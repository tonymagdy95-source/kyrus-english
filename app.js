/* Kyrus's English World - standalone build for GitHub Pages.
   Cambridge Primary Path 2, Units 1-4. Progress is kept in localStorage. */
(function () {
    const { UNITS, BADGES, SHOP, GAMES, PAIRS, CLUES, SPELL, SENTENCES, ODDS, ALL_SECTIONS, ALL_QUESTIONS, MCQ, shuffle, optionsFor } = window.KE;

    const KEY = 'kyrus-english.v1';
    const PIN = '1983';
    const INITIAL = { ava: '🦁', stars: 0, coins: 0, xp: 0, run: 0, best: 0, answered: 0, correct: 0, u: {}, games: {}, badges: [], days: {}, tests: [] };

    const blank = () => JSON.parse(JSON.stringify(INITIAL));

    function load() {
        try {
            const raw = localStorage.getItem(KEY);
            if (raw) return Object.assign(blank(), JSON.parse(raw));
        } catch (e) { /* keep going in memory */ }
        return blank();
    }

    let P = load();
    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* ignore */ }
    }

    const U = { screen: 'home', unitId: 'u1', quiz: null, result: null, gameId: 'monster', game: null, gameResult: null, pin: '', pinOk: false, confirmReset: false };
    let timer = null;
    const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };

    const $ = (s) => document.querySelector(s);
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const today = () => new Date().toISOString().slice(0, 10);
    const level = (xp) => 1 + Math.floor(xp / 100);
    const uState = (id) => P.u[id] || { best: 0, done: false, answered: 0, correct: 0, sections: {} };
    const secState = (unitId, secId) => (uState(unitId).sections || {})[secId] || { best: 0, total: 0, done: false };

    /* ---------- badges ---------- */
    function badgeEarned(name) {
        const finished = (u) => UNITS.filter((x) => x.id === u).length && uState(u).done;
        switch (name) {
            case 'First step': return P.answered >= 1;
            case 'Ten questions': return P.answered >= 10;
            case 'Hundred club': return P.answered >= 100;
            case 'Hot streak': return P.best >= 8;
            case 'Sharp shooter': return P.best >= 20;
            case 'Unit 1 explorer': return !!finished('u1');
            case 'Party planner': return !!finished('u2');
            case 'Healthy eater': return !!finished('u3');
            case 'Planet watcher': return !!finished('u4');
            case 'All four units': return UNITS.every((u) => uState(u.id).done);
            case 'Test taker': return P.tests.length >= 1;
            case 'Test winner': return P.tests.some((s) => s >= 16);
            case 'Game starter': return Object.keys(P.games).length >= 1;
            case 'Game fan': return Object.keys(P.games).length >= 5;
            case 'Perfect unit': return UNITS.some((u) => {
                const total = u.sections.reduce((n, s) => n + s.qs.length, 0);
                return uState(u.id).best >= total;
            });
            case 'Coin collector': return P.coins >= 200;
            default: return false;
        }
    }
    const earnedBadges = () => BADGES.filter((b) => badgeEarned(b.name)).map((b) => b.name);
    function awardBadges() {
        const fresh = BADGES.filter((b) => badgeEarned(b.name) && P.badges.indexOf(b.name) === -1).map((b) => b.name);
        P.badges = P.badges.concat(fresh);
        return fresh;
    }
    function answerOne(ok) {
        P.answered += 1;
        P.days[today()] = (P.days[today()] || 0) + 1;
        if (ok) {
            P.correct += 1;
            P.run += 1;
            if (P.run > P.best) P.best = P.run;
        } else P.run = 0;
    }

    /* ---------- chrome ---------- */
    function topBar() {
        return '<div class="km-top"><button class="km-ava" data-a="go" data-v="rewards" aria-label="My character and badges">' + P.ava + '</button>' +
            '<div class="km-who"><div class="km-name">Kyrus</div><div class="km-small">Level ' + level(P.xp) + ' · Grade 2</div></div>' +
            '<div class="km-stats"><span class="km-stat">⭐ ' + P.stars + '</span><span class="km-stat">🪙 ' + P.coins + '</span><span class="km-stat">🔥 ' + P.run + '</span></div></div>';
    }
    function nav() {
        const b = (id, label) => '<button class="km-navbtn' + (U.screen === id ? ' is-on' : '') + '" data-a="go" data-v="' + id + '">' + label + '</button>';
        return '<div class="km-nav">' + b('home', 'Home') + b('games', 'Games') + b('rewards', 'Rewards') + b('parent', 'Parent') + '</div>';
    }

    /* ---------- home ---------- */
    function homeView() {
        const done = UNITS.filter((u) => uState(u.id).done).length;
        const next = UNITS.filter((u) => !uState(u.id).done)[0] || UNITS[0];
        let res = '';
        if (U.result) {
            const r = U.result;
            res = '<div class="km-result"><div class="km-result-title">' + esc(r.title) + ': ' + r.correct + ' out of ' + r.total + '</div>' +
                '<div class="km-result-line">+' + r.coins + ' 🪙 and +' + r.stars + ' ⭐</div>' +
                (r.newBadges.length ? '<div class="km-result-line">New badge: ' + esc(r.newBadges.join(', ')) + '</div>' : '') +
                (r.wrong.length ? '<div class="km-result-wrong"><div class="km-small">Look at these again:</div><ul>' +
                    r.wrong.slice(0, 6).map((w) => '<li>' + esc(w.s) + ' <strong>' + esc(w.answerText) + '</strong></li>').join('') + '</ul></div>'
                    : '<div class="km-result-line">Every answer was right.</div>') +
                '<button class="km-btn km-btn-ghost" data-a="closeResult">Close</button></div>';
        }
        return topBar() + nav() +
            '<div class="km-hero"><div><div class="km-hero-title">Let\'s do some English, Kyrus</div>' +
            '<div class="km-small">' + done + ' of 4 units finished · ' + P.answered + ' questions answered</div></div>' +
            '<button class="km-btn km-btn-main" data-a="openUnit" data-v="' + next.id + '">' + (done === 0 ? 'Start Unit 1' : 'Continue Unit ' + next.n) + '</button></div>' +
            res +
            '<div class="km-group"><div class="km-group-label">' + done + ' of 4 finished</div><div class="km-group-head">Units</div>' +
            '<div class="km-chapters">' + UNITS.map((u) => {
                const st = uState(u.id);
                const total = u.sections.reduce((n, s) => n + s.qs.length, 0);
                const secsDone = u.sections.filter((s) => secState(u.id, s.id).done).length;
                return '<button class="km-chapter" style="border-color:' + u.color + '" data-a="openUnit" data-v="' + u.id + '">' +
                    '<span class="km-chapter-icon" style="background:' + u.color + '">' + u.icon + '</span>' +
                    '<span class="km-chapter-title">Unit ' + u.n + '. ' + esc(u.title) + '</span>' +
                    '<span class="km-chapter-meta">' + (st.done ? '✓ Finished · best ' + st.best + '/' + total : secsDone + ' of ' + u.sections.length + ' parts done · ' + total + ' questions') + '</span></button>';
            }).join('') + '</div></div>' +
            '<div class="km-group"><div class="km-group-label">Mixed questions from all four units</div>' +
            '<div class="km-testcard"><div><div class="km-card-title">📝 The big test</div><div class="km-small">20 questions from every unit. ' +
            (P.tests.length ? 'Best so far: ' + Math.max.apply(null, P.tests) + '/20' : 'Not tried yet.') + '</div></div>' +
            '<button class="km-btn km-btn-main" data-a="startTest">Take the test</button></div></div>' +
            '<div class="km-group"><div class="km-group-label">Eight games with English inside</div><div class="km-group-head">Games</div>' +
            '<div class="km-games-grid">' + GAMES.map((g) => '<button class="km-gamecard" data-a="openGame" data-v="' + g.id + '">' +
                '<span class="km-gamecard-icon" style="background:' + g.color + '">' + g.icon + '</span>' +
                '<span class="km-gamecard-name">' + esc(g.name) + '</span>' +
                '<span class="km-chapter-meta">' + (P.games[g.id] ? 'Best ' + P.games[g.id] : esc(g.about)) + '</span></button>').join('') + '</div></div>' +
            '<div class="km-group"><div class="km-group-label">' + earnedBadges().length + ' of ' + BADGES.length + ' badges</div>' +
            '<div class="km-badgerow">' + BADGES.slice(0, 6).map((b) => '<span class="km-badge' + (P.badges.indexOf(b.name) !== -1 ? ' is-on' : '') + '" title="' + esc(b.name) + '">' + b.icon + '</span>').join('') +
            '<button class="km-btn km-btn-ghost" data-a="go" data-v="rewards">See all badges</button></div></div>' +
            '<div class="km-closing">Made for Kyrus, Grade 2, English. The questions follow Cambridge Primary Path 2, Units 1 to 4: my neighborhood, celebrations, food, and how our planet changes.</div>';
    }

    /* ---------- unit ---------- */
    function unitView() {
        const u = UNITS.filter((x) => x.id === U.unitId)[0] || UNITS[0];
        const st = uState(u.id);
        const total = u.sections.reduce((n, s) => n + s.qs.length, 0);
        return topBar() + nav() + '<div class="km-chapter-view"><button class="km-link" data-a="go" data-v="home">← Back to the units</button>' +
            '<div class="km-chapter-head" style="background:' + u.color + '"><div class="km-chapter-head-icon">' + u.icon + '</div><div>' +
            '<div class="km-chapter-head-title">Unit ' + u.n + '. ' + esc(u.title) + '</div>' +
            '<div class="km-chapter-head-sub">' + esc(u.big) + ' · ' + total + ' questions' + (st.best ? ' · best ' + st.best + '/' + total : '') + '</div></div></div>' +
            u.sections.map((s) => {
                const ss = secState(u.id, s.id);
                return '<div class="km-note-card km-sec"><div class="km-sec-head"><span class="km-sec-icon">' + s.icon + '</span>' +
                    '<span class="km-sec-title">' + esc(s.title) + '</span>' +
                    '<span class="km-chapter-meta">' + (ss.done ? '✓ ' + ss.best + '/' + ss.total : s.qs.length + ' questions') + '</span></div>' +
                    s.teach.map((n) => '<div class="km-note-line"><strong>' + esc(n.h) + '</strong> ' + esc(n.b) +
                        (n.eg ? '<div class="km-note-eg">' + esc(n.eg) + '</div>' : '') + '</div>').join('') +
                    '<button class="km-btn km-btn-main" data-a="startSection" data-v="' + s.id + '">' + (ss.done ? 'Do this part again' : 'Start these ' + s.qs.length + ' questions') + '</button></div>';
            }).join('') + '</div>';
    }

    /* ---------- quiz ---------- */
    function makeQuiz(title, qs, unitId, sectionId) {
        return { title: title, qs: qs, i: 0, right: 0, wrong: [], unitId: unitId || '', sectionId: sectionId || '', picked: null, order: [], match: null };
    }

    function startQuiz(title, qs, unitId, sectionId) {
        U.quiz = makeQuiz(title, qs, unitId, sectionId);
        if (qs[0] && qs[0].t === 'match') U.quiz.match = matchState(qs[0]);
        U.result = null;
        U.screen = 'quiz';
        render();
    }

    function answerText(q) {
        if (q.t === 'mcq') return q.o[0];
        if (q.t === 'tf') return q.a ? 'True' : 'False';
        if (q.t === 'order') return q.w.join(' ');
        if (q.t === 'match') return q.pairs.map((p) => p[0] + ' = ' + p[1]).join(', ');
        return '';
    }

    function optionsHTML(q, idx, qstate) {
        const r = optionsFor(q, idx);
        return '<div class="km-options">' + r.options.map((o, i) => {
            let cls = 'km-option';
            if (qstate.picked !== null) {
                if (i === r.answer) cls += ' is-right';
                else if (i === qstate.picked) cls += ' is-wrong';
            }
            return '<button class="' + cls + '" data-a="pick" data-v="' + i + '"' + (qstate.picked !== null ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>';
    }

    function tfHTML(q, qstate) {
        const opts = ['True', 'False'];
        return '<div class="km-options">' + opts.map((o, i) => {
            const right = (i === 0) === q.a;
            let cls = 'km-option';
            if (qstate.picked !== null) {
                if (right) cls += ' is-right';
                else if (i === qstate.picked) cls += ' is-wrong';
            }
            return '<button class="' + cls + '" data-a="pickTf" data-v="' + i + '"' + (qstate.picked !== null ? ' disabled' : '') + '>' + o + '</button>';
        }).join('') + '</div>';
    }

    function orderHTML(q, qstate) {
        const order = qstate.shuffled || q.w.map((w, i) => i);
        const built = qstate.order.map((i) => q.w[i]);
        const pool = order.map((i) => ({ w: q.w[i], i: i })).filter((x) => qstate.order.indexOf(x.i) === -1);
        const finished = qstate.picked !== null;
        return '<div class="km-build' + (finished ? (qstate.ok ? ' is-right' : ' is-wrong') : '') + '">' + (built.length ? built.map((w) => esc(w)).join(' ') : '<span class="km-small">Tap the words in the right order</span>') + '</div>' +
            '<div class="km-tiles">' + pool.map((x) => '<button class="km-tile" data-a="orderPick" data-v="' + x.i + '"' + (finished ? ' disabled' : '') + '>' + esc(x.w) + '</button>').join('') + '</div>' +
            (finished ? '' : '<button class="km-btn km-btn-ghost km-btn-small" data-a="orderUndo"' + (qstate.order.length ? '' : ' disabled') + '>Undo one word</button>');
    }

    function matchHTML(q, qstate) {
        const m = qstate.match;
        const left = m.left.map((i) => ({ i: i, text: q.pairs[i][0] }));
        const right = m.right.map((i) => ({ i: i, text: q.pairs[i][1] }));
        const donePairs = m.done;
        return '<div class="km-match">' +
            '<div class="km-match-col">' + left.map((x) => {
                const isDone = donePairs.indexOf(x.i) !== -1;
                const cls = 'km-mitem' + (isDone ? ' is-done' : '') + (m.picked === x.i ? ' is-on' : '');
                return '<button class="' + cls + '" data-a="matchLeft" data-v="' + x.i + '"' + (isDone || m.picked !== null && m.picked === x.i ? '' : '') + '>' + esc(x.text) + '</button>';
            }).join('') + '</div>' +
            '<div class="km-match-col">' + right.map((x) => {
                const isDone = donePairs.indexOf(x.i) !== -1;
                return '<button class="km-mitem' + (isDone ? ' is-done' : '') + '" data-a="matchRight" data-v="' + x.i + '"' + (isDone ? ' disabled' : '') + '>' + esc(x.text) + '</button>';
            }).join('') + '</div></div>' +
            '<div class="km-small km-center">' + (m.picked === null ? 'Tap a word on the left, then its meaning on the right.' : 'Now tap the meaning.') + '</div>' +
            (m.note ? '<div class="km-note">' + esc(m.note) + '</div>' : '');
    }

    function quizView() {
        const q = U.quiz;
        if (!q) return homeView();
        const item = q.qs[q.i];
        if (!item) return homeView();
        let inner = '';
        if (item.text) inner += '<div class="km-passage">' + esc(item.text) + '</div>';
        inner += '<div class="km-qtext">' + esc(item.s) + '</div>';
        if (item.t === 'mcq') inner += optionsHTML(item, q.i, q);
        else if (item.t === 'tf') inner += tfHTML(item, q);
        else if (item.t === 'order') inner += orderHTML(item, q);
        else if (item.t === 'match') inner += matchHTML(item, q);
        if (q.picked !== null) {
            const good = q.t === 'match' ? q.match.wrong === 0 : q.ok;
            inner += '<div class="km-feedback ' + (good ? 'is-good' : 'is-bad') + '">' +
                '<div class="km-feedback-title">' + (good ? 'Right!' : 'Not this time.') + '</div>' +
                '<div>' + esc(item.why || '') + '</div>' +
                (!good ? '<div class="km-small">The answer is: ' + esc(answerText(item)) + '</div>' : '') +
                '<button class="km-btn km-btn-main" data-a="nextQ">' + (q.i + 1 >= q.qs.length ? 'See my score' : 'Next question') + '</button></div>';
        }
        return topBar() +
            '<div class="km-quiz-top"><button class="km-link" data-a="quitQuiz">← Back</button><span class="km-small">' + esc(q.title) + '</span><span class="km-small">' + (q.i + 1) + ' / ' + q.qs.length + '</span></div>' +
            '<div class="km-progress"><div class="km-progress-fill" style="width:' + (q.i / q.qs.length) * 100 + '%"></div></div>' + inner;
    }

    function finishQuiz() {
        const q = U.quiz;
        const coins = q.right * 2 + (q.right === q.qs.length ? 20 : 0);
        P.coins += coins;
        P.stars += q.right;
        P.xp += q.right * 5;
        if (q.sectionId) {
            const st = uState(q.unitId);
            st.sections = st.sections || {};
            const prev = st.sections[q.sectionId] || { best: 0, total: 0, done: false };
            st.sections[q.sectionId] = { best: Math.max(prev.best, q.right), total: q.qs.length, done: true };
            P.u[q.unitId] = st;
        }
        if (q.unitId) {
            const u = UNITS.filter((x) => x.id === q.unitId)[0];
            const st = uState(q.unitId);
            const total = u.sections.reduce((n, s) => n + s.qs.length, 0);
            const secsDone = u.sections.every((s) => (st.sections || {})[s.id]);
            if (secsDone) {
                const sumBest = u.sections.reduce((n, s) => n + ((st.sections[s.id] || {}).best || 0), 0);
                st.best = Math.max(st.best, sumBest);
                st.done = true;
            }
            st.answered = (st.answered || 0) + q.qs.length;
            st.correct = (st.correct || 0) + q.right;
            P.u[q.unitId] = st;
        }
        if (q.title === 'The big test') P.tests = P.tests.concat([q.right]);
        const gained = awardBadges();
        save();
        U.result = { title: q.title, correct: q.right, total: q.qs.length, coins: coins, stars: q.right, newBadges: gained, wrong: q.wrong };
        U.quiz = null;
        U.screen = 'home';
        render();
    }

    function bigTestQs() {
        const picked = [];
        UNITS.forEach((u) => {
            const pool = shuffle(u.sections.flatMap((s) => s.qs), rnd(1, 99999)).slice(0, 4);
            picked.push.apply(picked, pool);
        });
        return shuffle(picked.concat(shuffle(ALL_QUESTIONS, rnd(1, 99999)).slice(0, 4).map((x) => x.q)), rnd(1, 99999)).slice(0, 20);
    }

    /* ---------- games ---------- */
    function randomQ() {
        const pick = MCQ[rnd(0, MCQ.length - 1)];
        return { q: pick.q, idx: rnd(0, 3), label: pick.section };
    }
    function startGame(id) {
        stopTimer();
        U.gameId = id;
        U.gameResult = null;
        U.screen = 'game';
        const g = { right: 0, tries: 0, note: '' };
        if (id === 'monster') Object.assign(g, { hp: 100, lives: 3, locked: false }, randomQ());
        if (id === 'rocket') Object.assign(g, { step: 0 }, randomQ());
        if (id === 'race') Object.assign(g, { left: 60, flash: '' }, randomQ());
        if (id === 'balloon') Object.assign(g, balloonRound(), { round: 0 });
        if (id === 'memory') Object.assign(g, memoryBoard(), { open: [], done: [], moves: 0 });
        if (id === 'train') Object.assign(g, trainRound(), { round: 0, mistakes: 0 });
        if (id === 'spell') Object.assign(g, spellRound(), { round: 0, mistakes: 0 });
        if (id === 'odd') Object.assign(g, oddRound(), { round: 0 });
        U.game = g;
        if (id === 'race') {
            timer = setInterval(function () {
                if (!U.game) return;
                U.game.left -= 1;
                if (U.game.left <= 0) { stopTimer(); endGame('right answers', U.game.right, U.game.tries); return; }
                if (U.screen === 'game') render();
            }, 1000);
        }
        render();
    }
    function balloonRound() {
        const c = CLUES[rnd(0, CLUES.length - 1)];
        return { clue: c.clue, answer: c.words[0], balloons: shuffle(c.words, rnd(1, 999)) };
    }
    function memoryBoard() {
        const picked = shuffle(PAIRS, rnd(1, 9999)).slice(0, 6);
        const deck = [];
        picked.forEach((p, i) => {
            deck.push({ key: i + '-w', pair: i, text: p.w });
            deck.push({ key: i + '-m', pair: i, text: p.m });
        });
        return { cards: shuffle(deck, rnd(1, 9999)) };
    }
    function trainRound() {
        const s = SENTENCES[rnd(0, SENTENCES.length - 1)];
        return { sentence: s, words: shuffle(s.map((w, i) => i), rnd(1, 9999)), built: [] };
    }
    function spellRound() {
        const s = SPELL[rnd(0, SPELL.length - 1)];
        return { word: s.w, clue: s.clue, letters: shuffle(s.w.split('').map((c, i) => i), rnd(1, 9999)), built: [] };
    }
    function oddRound() {
        const o = ODDS[rnd(0, ODDS.length - 1)];
        return { words: shuffle(o.o, rnd(1, 9999)), answer: o.o[0], why: o.why };
    }
    function endGame(label, score, total) {
        stopTimer();
        P.coins += score * 2;
        P.stars += score;
        P.xp += score * 3;
        P.games[U.gameId] = Math.max(P.games[U.gameId] || 0, score);
        awardBadges();
        save();
        U.gameResult = { score: score, total: total, label: label };
        U.game = null;
        render();
    }
    function askCard(q, idx) {
        const r = optionsFor(q, idx);
        return '<div class="km-ask"><div class="km-ask-text">' + esc(q.s) + '</div>' +
            (q.text ? '<div class="km-passage">' + esc(q.text) + '</div>' : '') +
            '<div class="km-options">' + r.options.map((o, i) => '<button class="km-option" data-a="gpick" data-v="' + i + '">' + esc(o) + '</button>').join('') + '</div></div>';
    }
    function gameView() {
        const info = GAMES.filter((g) => g.id === U.gameId)[0] || GAMES[0];
        const g = U.game;
        let inner = '';
        if (U.gameResult) {
            inner = '<div class="km-result"><div class="km-result-title">' + esc(info.name) + ' finished</div>' +
                '<div class="km-result-line">' + U.gameResult.score + ' ' + esc(U.gameResult.label) + ' out of ' + U.gameResult.total + '</div>' +
                '<div class="km-result-line">+' + U.gameResult.score * 2 + ' 🪙</div>' +
                '<button class="km-btn km-btn-main" data-a="openGame" data-v="' + U.gameId + '">Play again</button>' +
                '<button class="km-btn km-btn-ghost" data-a="go" data-v="games">All games</button></div>';
        } else if (g && U.gameId === 'monster') {
            inner = '<div class="km-battle-top"><div><div class="km-monster-face">👹</div>' +
                '<div class="km-hpbar"><div class="km-hpfill" style="width:' + Math.max(0, g.hp) + '%"></div></div>' +
                '<div class="km-small">Monster ' + Math.max(0, g.hp) + ' / 100</div></div>' +
                '<div class="km-player"><div class="km-hero-face">' + P.ava + '</div><div class="km-hearts">' + '❤️'.repeat(Math.max(0, g.lives)) + '</div></div></div>' +
                askCard(g.q, g.idx) + '<div class="km-note">' + esc(g.note) + '</div>';
        } else if (g && U.gameId === 'rocket') {
            inner = '<div class="km-rocket-track"><div class="km-moon">🌕</div><div class="km-rocket" style="bottom:' + g.step * 9 + '%">🚀</div></div>' +
                '<div class="km-small km-center">Step ' + g.step + ' of 10</div>' + askCard(g.q, g.idx) + '<div class="km-note">' + esc(g.note) + '</div>';
        } else if (g && U.gameId === 'race') {
            inner = '<div class="km-timerbar"><div class="km-timerfill" style="width:' + Math.max(0, (g.left / 60) * 100) + '%"></div></div>' +
                '<div class="km-row-between"><span class="km-big">' + g.left + 's</span><span class="km-small">Score ' + g.right + '</span></div>' +
                askCard(g.q, g.idx) + '<div class="km-note">' + esc(g.flash) + '</div>';
        } else if (g && U.gameId === 'balloon') {
            inner = '<div class="km-game-prompt">' + esc(g.clue) + '</div><div class="km-balloons">' +
                g.balloons.map((b, i) => '<button class="km-balloon" style="animation-delay:' + i * 0.2 + 's" data-a="balloon" data-v="' + esc(b) + '">' + esc(b) + '</button>').join('') +
                '</div><div class="km-small km-center">Clue ' + (g.round + 1) + ' of 10</div><div class="km-note">' + esc(g.note) + '</div>';
        } else if (g && U.gameId === 'memory') {
            inner = '<div class="km-game-prompt">Match each word with its meaning.</div><div class="km-memory">' +
                g.cards.map((c) => {
                    const shown = g.open.indexOf(c.key) !== -1 || g.done.indexOf(c.key) !== -1;
                    const cls = 'km-mcard' + (shown ? ' is-open' : '') + (g.done.indexOf(c.key) !== -1 ? ' is-done' : '');
                    return '<button class="' + cls + '" data-a="flip" data-v="' + c.key + '">' + (shown ? esc(c.text) : '?') + '</button>';
                }).join('') + '</div>' +
                '<div class="km-row-between"><span class="km-small">Turns: ' + g.moves + '</span><span class="km-note">' + esc(g.note) + '</span></div>';
        } else if (g && U.gameId === 'train') {
            const built = g.built.map((i) => g.sentence[i]).join(' ');
            const pool = g.words.filter((i) => g.built.indexOf(i) === -1);
            inner = '<div class="km-game-prompt">Load the wagons with the words in the right order.</div>' +
                '<div class="km-train"><span class="km-loco">🚂</span>' + g.built.map((i) => '<span class="km-wagon">' + esc(g.sentence[i]) + '</span>').join('') + '</div>' +
                '<div class="km-numbers">' + pool.map((i) => '<button class="km-num" data-a="wagon" data-v="' + i + '">' + esc(g.sentence[i]) + '</button>').join('') + '</div>' +
                '<div class="km-small km-center">' + (built ? esc(built) : 'Start with the first word') + '</div>' +
                '<div class="km-note">' + esc(g.note) + '</div><div class="km-small km-center">Sentence ' + (g.round + 1) + ' of 4 · mistakes ' + g.mistakes + '</div>';
        } else if (g && U.gameId === 'spell') {
            const pool = g.letters.filter((i) => g.built.indexOf(i) === -1);
            inner = '<div class="km-game-prompt">' + esc(g.clue) + '</div>' +
                '<div class="km-build' + (g.built.length === g.word.length ? (g.note ? ' is-right' : '') : '') + '">' + (g.built.map((i) => esc(g.word[i])).join('') || '<span class="km-small">Tap the letters in order</span>') + '</div>' +
                '<div class="km-tiles">' + pool.map((i) => '<button class="km-tile" data-a="spellPick" data-v="' + i + '">' + esc(g.word[i]) + '</button>').join('') + '</div>' +
                '<div class="km-note">' + esc(g.note) + '</div><div class="km-small km-center">Word ' + (g.round + 1) + ' of 6</div>';
        } else if (g && U.gameId === 'odd') {
            inner = '<div class="km-game-prompt">Three of these belong together. Which one does not?</div>' +
                '<div class="km-options">' + g.words.map((w) => '<button class="km-option" data-a="oddPick" data-v="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div>' +
                '<div class="km-note">' + esc(g.note) + '</div><div class="km-small km-center">Round ' + (g.round + 1) + ' of 8</div>';
        }
        return topBar() + '<div class="km-quiz-top"><button class="km-link" data-a="go" data-v="games">← All games</button>' +
            '<span class="km-small">' + info.icon + ' ' + esc(info.name) + '</span><span></span></div>' + inner;
    }
    function gamesView() {
        return topBar() + nav() + '<div class="km-games-grid">' + GAMES.map((g) => '<button class="km-gamecard" data-a="openGame" data-v="' + g.id + '">' +
            '<span class="km-gamecard-icon" style="background:' + g.color + '">' + g.icon + '</span>' +
            '<span class="km-gamecard-name">' + esc(g.name) + '</span>' +
            '<span class="km-chapter-meta">' + esc(g.about) + '</span></button>').join('') + '</div>';
    }

    /* ---------- rewards ---------- */
    function rewardsView() {
        return topBar() + nav() +
            '<div class="km-reward-top"><div class="km-big-ava">' + P.ava + '</div><div><div class="km-card-title">My character</div>' +
            '<div class="km-small">' + P.coins + ' 🪙 to spend · ' + earnedBadges().length + ' badges earned</div></div></div>' +
            '<div class="km-group"><div class="km-group-head">Characters you can buy</div><div class="km-shop">' +
            SHOP.map((s) => {
                const on = P.ava === s.icon;
                const can = P.coins >= s.price;
                return '<button class="km-shopitem' + (on ? ' is-on' : '') + '" data-a="buy" data-v="' + esc(s.icon) + '" data-p="' + s.price + '"' + (!can && !on ? ' disabled' : '') + '>' +
                    '<span class="km-shop-icon">' + s.icon + '</span><span class="km-shop-name">' + esc(s.name) + '</span>' +
                    '<span class="km-shop-price">' + (on ? 'Using' : s.price === 0 ? 'Free' : s.price + ' 🪙') + '</span></button>';
            }).join('') + '</div><div class="km-small">A character costs coins, and coins come from right answers. Tap a character you can afford to switch to it.</div></div>' +
            '<div class="km-group"><div class="km-group-head">' + earnedBadges().length + ' of ' + BADGES.length + ' earned</div><div class="km-badges">' +
            BADGES.map((b) => {
                const on = P.badges.indexOf(b.name) !== -1;
                return '<div class="km-badgecard' + (on ? ' is-on' : '') + '"><span class="km-badge-icon">' + (on ? b.icon : '🔒') + '</span>' +
                    '<span class="km-badge-name">' + esc(b.name) + '</span><span class="km-chapter-meta">' + esc(b.need) + '</span></div>';
            }).join('') + '</div></div>';
    }

    /* ---------- parent ---------- */
    function parentView() {
        if (!U.pinOk) {
            const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
            return topBar() + nav() + '<div class="km-pin"><div class="km-card-title">Parent dashboard</div>' +
                '<div class="km-small">Enter the four-digit parent code.</div>' +
                '<div class="km-pin-dots">' + U.pin.replace(/./g, '•') + '</div>' +
                '<div class="km-keypad">' + keys.map((k) => '<button class="km-key" data-a="pin" data-v="' + k + '">' + k + '</button>').join('') +
                '<button class="km-key" data-a="pinClear">Clear</button><button class="km-key" data-a="pin" data-v="0">0</button><button class="km-key" data-a="pinBack">←</button></div>' +
                '<button class="km-btn km-btn-main" data-a="pinOpen">Open</button>' +
                (U.pin.length === 4 && U.pin !== PIN ? '<div class="km-note">That code is not right.</div>' : '') + '</div>';
        }
        const accuracy = P.answered ? Math.round((P.correct / P.answered) * 100) : 0;
        const days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toISOString().slice(0, 10);
            days.push({ key: key, label: d.toLocaleDateString('en-GB', { weekday: 'short' }), n: P.days[key] || 0 });
        }
        const maxDay = Math.max.apply(null, [1].concat(days.map((d) => d.n)));
        const weak = [];
        UNITS.forEach((u) => {
            const st = uState(u.id);
            u.sections.forEach((s) => {
                const ss = (st.sections || {})[s.id];
                if (ss && ss.best < Math.ceil(ss.total * 0.7)) weak.push(s.title + ' (Unit ' + u.n + '): best ' + ss.best + ' out of ' + ss.total);
            });
        });
        return topBar() + nav() + '<div class="km-parent"><div class="km-row-between"><div class="km-card-title">Parent dashboard</div>' +
            '<button class="km-link" data-a="pinLock">Lock</button></div>' +
            '<div class="km-facts">' +
            '<div class="km-fact"><span>Questions answered</span><strong>' + P.answered + '</strong></div>' +
            '<div class="km-fact"><span>Right answers</span><strong>' + P.correct + '</strong></div>' +
            '<div class="km-fact"><span>Accuracy</span><strong>' + accuracy + '%</strong></div>' +
            '<div class="km-fact"><span>Best streak</span><strong>' + P.best + '</strong></div>' +
            '<div class="km-fact"><span>Units finished</span><strong>' + UNITS.filter((u) => uState(u.id).done).length + ' of 4</strong></div>' +
            '<div class="km-fact"><span>The big test</span><strong>' + (P.tests.length ? P.tests.join(', ') + ' out of 20' : 'none yet') + '</strong></div></div>' +
            '<div class="km-card-title km-mt">Answers this week</div><div class="km-week">' +
            days.map((d) => '<div class="km-week-col"><div class="km-week-bar" style="height:' + (d.n / maxDay) * 100 + '%"></div>' +
                '<div class="km-week-n">' + d.n + '</div><div class="km-week-label">' + d.label + '</div></div>').join('') + '</div>' +
            '<div class="km-card-title km-mt">Each unit</div><table class="km-table"><thead><tr><th>Unit</th><th>Best</th><th>Answered</th><th>Right</th><th>Parts done</th></tr></thead><tbody>' +
            UNITS.map((u) => {
                const st = uState(u.id);
                const total = u.sections.reduce((n, s) => n + s.qs.length, 0);
                const secsDone = u.sections.filter((s) => (st.sections || {})[s.id]).length;
                return '<tr><td>Unit ' + u.n + '. ' + esc(u.title) + '</td><td>' + st.best + '/' + total + '</td><td>' + (st.answered || 0) + '</td><td>' + (st.correct || 0) + '</td><td>' + secsDone + ' of ' + u.sections.length + '</td></tr>';
            }).join('') +
            '</tbody></table>' +
            '<div class="km-card-title km-mt">What needs work</div>' +
            (weak.length ? '<ul class="km-list">' + weak.map((w) => '<li>' + esc(w) + '</li>').join('') + '</ul>'
                : '<div class="km-small">' + (P.answered ? 'No weak part so far.' : 'Nothing answered yet.') + '</div>') +
            '<div class="km-card-title km-mt">Games</div><div class="km-small">' + Object.keys(P.games).length + ' of 8 played' + (P.games.race ? ' · best 60 second race: ' + P.games.race : '') + '</div>' +
            '<div class="km-mt"><button class="km-btn km-btn-danger" data-a="reset">' + (U.confirmReset ? 'Tap again to erase all progress' : 'Reset progress') + '</button></div>' +
            '<div class="km-small km-mt">Progress is saved in this browser on this device.</div></div>';
    }

    /* ---------- render ---------- */
    function render() {
        let body = '';
        if (U.screen === 'home') body = homeView();
        else if (U.screen === 'unit') body = unitView();
        else if (U.screen === 'quiz') body = quizView();
        else if (U.screen === 'games') body = gamesView();
        else if (U.screen === 'game') body = gameView();
        else if (U.screen === 'rewards') body = rewardsView();
        else if (U.screen === 'parent') body = parentView();
        const header = U.screen === 'home'
            ? '<h1 class="km-h1">Kyrus\'s English World</h1><div class="km-fact-line">Grade 2 · Cambridge Primary Path 2 · Units 1-4</div>' +
              '<p class="km-intro">Four units with the words, grammar, phonics, reading and writing from the book. Twenty or more questions in every unit, a big test, eight games, badges and coins. All in English.</p>'
            : '<div class="km-mini-head">Kyrus\'s English World</div>';
        $('#app').innerHTML = '<div class="km-card">' + header + '<div class="km-app">' + body + '</div></div>';
    }

    /* ---------- events ---------- */
    document.addEventListener('click', function (e) {
        const el = e.target.closest('[data-a]');
        if (!el) return;
        const a = el.getAttribute('data-a');
        const v = el.getAttribute('data-v');
        const g = U.game;

        if (a === 'go') { stopTimer(); U.screen = v; if (v === 'home') U.result = null; if (v === 'parent') { U.pin = ''; U.pinOk = false; } if (v === 'games') U.gameResult = null; render(); return; }
        if (a === 'openUnit') { stopTimer(); U.unitId = v; U.screen = 'unit'; render(); return; }
        if (a === 'startSection') {
            const unit = UNITS.filter((x) => x.id === U.unitId)[0];
            const sec = unit.sections.filter((s) => s.id === v)[0];
            const qs = shuffle(sec.qs, rnd(1, 9999)).map((q) => prepQ(q));
            startQuiz(sec.title, qs, unit.id, sec.id);
            return;
        }
        if (a === 'startTest') { startQuiz('The big test', bigTestQs().map((q) => prepQ(q)), '', ''); return; }
        if (a === 'quitQuiz') { U.quiz = null; U.screen = U.unitId ? 'unit' : 'home'; render(); return; }
        if (a === 'closeResult') { U.result = null; render(); return; }
        if (a === 'openGame') { startGame(v); return; }

        const q = U.quiz;
        if (a === 'pick' && q && q.picked === null) {
            const item = q.qs[q.i];
            const r = optionsFor(item, q.i);
            const idx = parseInt(v, 10);
            const ok = idx === r.answer;
            q.picked = idx;
            q.ok = ok;
            answerOne(ok);
            if (ok) q.right += 1; else q.wrong.push({ s: item.s, answerText: answerText(item) });
            render();
            return;
        }
        if (a === 'pickTf' && q && q.picked === null) {
            const item = q.qs[q.i];
            const idx = parseInt(v, 10);
            const ok = (idx === 0) === item.a;
            q.picked = idx;
            q.ok = ok;
            answerOne(ok);
            if (ok) q.right += 1; else q.wrong.push({ s: item.s, answerText: answerText(item) });
            render();
            return;
        }
        if (a === 'orderPick' && q && q.picked === null) {
            const item = q.qs[q.i];
            q.order.push(parseInt(v, 10));
            if (q.order.length === item.w.length) {
                const ok = q.order.every((x, i) => x === i);
                q.picked = 'done';
                q.ok = ok;
                answerOne(ok);
                if (ok) q.right += 1; else q.wrong.push({ s: item.s, answerText: answerText(item) });
            }
            render();
            return;
        }
        if (a === 'orderUndo' && q && q.picked === null) { q.order.pop(); render(); return; }
        if (a === 'matchLeft' && q && q.picked === null) { q.match.picked = parseInt(v, 10); render(); return; }
        if (a === 'matchRight' && q && q.picked === null) {
            const m = q.match;
            if (m.picked === null) return;
            const right = parseInt(v, 10);
            if (right === m.picked) {
                m.done.push(right);
                m.picked = null;
                m.note = '';
                if (m.done.length === q.qs[q.i].pairs.length) {
                    const ok = m.wrong === 0;
                    q.picked = 'done';
                    q.ok = ok;
                    answerOne(ok);
                    if (ok) q.right += 1; else q.wrong.push({ s: q.qs[q.i].s, answerText: answerText(q.qs[q.i]) });
                }
            } else {
                m.wrong += 1;
                m.picked = null;
                m.note = 'Not that one. Try another meaning.';
            }
            render();
            return;
        }
        if (a === 'nextQ' && q && q.picked !== null) {
            if (q.i + 1 >= q.qs.length) { finishQuiz(); return; }
            q.i += 1;
            q.picked = null;
            q.ok = null;
            q.order = [];
            q.match = q.qs[q.i].t === 'match' ? matchState(q.qs[q.i]) : null;
            render();
            return;
        }

        if (a === 'gpick' && g) {
            const r = optionsFor(g.q, g.idx);
            const ok = parseInt(v, 10) === r.answer;
            answerOne(ok);
            g.tries += 1;
            if (U.gameId === 'monster') {
                if (g.locked) return;
                g.locked = true;
                if (ok) { g.right += 1; g.hp -= 25; g.note = 'Hit! The monster loses 25.'; }
                else { g.lives -= 1; g.note = 'The monster hits you. The answer is ' + g.q.o[0] + '.'; }
                render();
                setTimeout(function () {
                    if (g.hp <= 0 || g.lives <= 0) { endGame('hits', g.right, g.tries); return; }
                    const nx = randomQ(); g.q = nx.q; g.idx = nx.idx; g.note = ''; g.locked = false; render();
                }, 900);
                return;
            }
            if (U.gameId === 'rocket') {
                if (ok) { g.right += 1; g.step = Math.min(10, g.step + 1); g.note = 'Up you go!'; }
                else { g.step = Math.max(0, g.step - 1); g.note = 'Not this one. The answer is ' + g.q.o[0] + '.'; }
                render();
                setTimeout(function () {
                    if (g.step >= 10) { endGame('right answers', g.right, g.tries); return; }
                    const nx = randomQ(); g.q = nx.q; g.idx = nx.idx; g.note = ''; render();
                }, 900);
                return;
            }
            if (U.gameId === 'race') {
                if (ok) g.right += 1;
                g.flash = ok ? '✓' : '✗ ' + g.q.o[0];
                const nx = randomQ(); g.q = nx.q; g.idx = nx.idx;
                render();
                return;
            }
            return;
        }
        if (a === 'balloon' && g) {
            if (g.note) return;
            const ok = v === g.answer;
            answerOne(ok);
            g.tries += 1;
            if (ok) g.right += 1;
            g.note = ok ? 'Pop! That is the word.' : 'Not that one. The answer is ' + g.answer + '.';
            render();
            setTimeout(function () {
                if (g.round >= 9) { endGame('right answers', g.right, 10); return; }
                const nx = balloonRound();
                g.round += 1; g.clue = nx.clue; g.answer = nx.answer; g.balloons = nx.balloons; g.note = '';
                render();
            }, 800);
            return;
        }
        if (a === 'flip' && g) {
            if (g.open.length >= 2 || g.open.indexOf(v) !== -1 || g.done.indexOf(v) !== -1) return;
            g.open.push(v);
            render();
            if (g.open.length === 2) {
                const a1 = g.cards.filter((c) => c.key === g.open[0])[0];
                const b1 = g.cards.filter((c) => c.key === g.open[1])[0];
                g.moves += 1;
                const same = a1.pair === b1.pair;
                answerOne(same);
                setTimeout(function () {
                    if (same) {
                        g.done = g.done.concat(g.open);
                        g.open = [];
                        g.note = 'Match!';
                        render();
                        if (g.done.length === g.cards.length) endGame('pairs in turns', 6, g.moves);
                    } else { g.open = []; g.note = ''; render(); }
                }, same ? 200 : 800);
            }
            return;
        }
        if (a === 'wagon' && g) {
            const i = parseInt(v, 10);
            const expected = g.built.length;
            if (i === expected) {
                answerOne(true);
                g.built.push(i);
                g.note = '';
                render();
                if (g.built.length === g.sentence.length) {
                    g.right += 1;
                    setTimeout(function () {
                        if (g.round >= 3) { endGame('sentences built', g.right, 4); return; }
                        g.round += 1;
                        const nx = trainRound();
                        g.sentence = nx.sentence; g.words = nx.words; g.built = [];
                        render();
                    }, 800);
                }
            } else {
                answerOne(false);
                g.mistakes += 1;
                g.note = 'Not that word next. Read the sentence from the start.';
                render();
            }
            return;
        }
        if (a === 'spellPick' && g) {
            const i = parseInt(v, 10);
            if (i === g.built.length) {
                answerOne(true);
                g.built.push(i);
                g.note = '';
                if (g.built.length === g.word.length) {
                    g.right += 1;
                    g.note = 'Yes! ' + g.word + '.';
                    render();
                    setTimeout(function () {
                        if (g.round >= 5) { endGame('words spelled', g.right, 6); return; }
                        g.round += 1;
                        const nx = spellRound();
                        g.word = nx.word; g.clue = nx.clue; g.letters = nx.letters; g.built = []; g.note = '';
                        render();
                    }, 900);
                    return;
                }
                render();
            } else {
                answerOne(false);
                g.mistakes += 1;
                g.note = 'That letter does not come next.';
                render();
            }
            return;
        }
        if (a === 'oddPick' && g) {
            if (g.note) return;
            const ok = v === g.answer;
            answerOne(ok);
            g.tries += 1;
            if (ok) g.right += 1;
            g.note = ok ? 'Yes! ' + g.why : 'Not this one. The odd word is ' + g.answer + '. ' + g.why;
            render();
            setTimeout(function () {
                if (g.round >= 7) { endGame('right answers', g.right, 8); return; }
                const nx = oddRound();
                g.round += 1; g.words = nx.words; g.answer = nx.answer; g.why = nx.why; g.note = '';
                render();
            }, 1200);
            return;
        }
        if (a === 'buy') {
            const price = parseInt(el.getAttribute('data-p'), 10);
            if (P.coins < price) return;
            P.coins -= price;
            P.ava = v;
            save();
            render();
            return;
        }
        if (a === 'pin') { if (U.pin.length < 4) { U.pin += v; render(); } return; }
        if (a === 'pinClear') { U.pin = ''; render(); return; }
        if (a === 'pinBack') { U.pin = U.pin.slice(0, -1); render(); return; }
        if (a === 'pinOpen') { if (U.pin === PIN) { U.pinOk = true; U.pin = ''; } else { U.pin = ''; } render(); return; }
        if (a === 'pinLock') { U.pinOk = false; U.pin = ''; render(); return; }
        if (a === 'reset') {
            if (U.confirmReset) { P = blank(); save(); U.confirmReset = false; } else U.confirmReset = true;
            render();
            return;
        }
    });

    function prepQ(q) {
        const out = JSON.parse(JSON.stringify(q));
        if (q.t === 'order') out.shuffled = shuffle(q.w.map((w, i) => i), rnd(1, 9999));
        return out;
    }
    function matchState(q) {
        return { left: shuffle(q.pairs.map((p, i) => i), rnd(1, 999)), right: shuffle(q.pairs.map((p, i) => i), rnd(1, 999)), done: [], wrong: 0, picked: null };
    }
    window.addEventListener('beforeunload', stopTimer);
    render();
})();
