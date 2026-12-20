/* All the English content for Kyrus's English World.
   Cambridge Primary Path 2, Student's Book, Units 1-4.
   Question types:
     mcq   - four options, first option in `o` is the right one
     tf    - true or false
     order - put the words in the right order (`w` is already in order)
     match - match each left item with its right item (`pairs`)
   `text` on a question shows a short reading passage above it. */

const UNITS = [
{
    id: 'u1', n: 1, icon: '🏘️', color: '#6c4cf1',
    title: 'What is in my neighborhood?',
    big: 'Big Question: What is in my neighborhood?',
    sections: [
    {
        id: 'u1s1', icon: '🔤', title: 'Word bank 1: jobs and places',
        teach: [
            { h: 'People and their places', b: 'A firefighter works at a fire station and puts out fires. A doctor works at a hospital and helps sick people. A conductor works on a train, and the train stops at the train station.' },
            { h: 'Say it right', b: 'We say a doctor works AT a hospital and a conductor works ON a train.', eg: 'The firefighter works at the fire station.' },
        ],
        qs: [
            { t: 'mcq', s: 'Who puts out fires?', o: ['A firefighter', 'A doctor', 'A conductor', 'A baker'], why: 'A firefighter works at a fire station and puts out fires.' },
            { t: 'mcq', s: 'Where does a doctor work?', o: ['At a hospital', 'At a fire station', 'On a train', 'At a bakery'], why: 'A doctor helps sick people at a hospital.' },
            { t: 'mcq', s: 'The train stops at the ___.', o: ['train station', 'hospital', 'bakery', 'museum'], why: 'Trains stop at the train station.' },
            { t: 'mcq', s: 'Who works on a train?', o: ['A conductor', 'A firefighter', 'A doctor', 'A security guard'], why: 'The conductor works on the train.' },
        ],
    },
    {
        id: 'u1s2', icon: '🔦', title: 'Word bank 2: the security guard',
        teach: [
            { h: 'New words', b: 'A security guard keeps a place safe. Mr. Rogers is the security guard at the wax museum. He carries a flashlight, he checks the alarms, and he walks around the exhibits. Wax figures are made of wax.' },
            { h: 'Remember', b: 'A job is the work you do. An exhibit is something you go to see in a museum.', eg: 'My job starts at 7 o\'clock.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which word means a light you carry in your hand?', o: ['A flashlight', 'An alarm', 'A vest', 'An exhibit'], why: 'A flashlight is a small light you carry.' },
            { t: 'mcq', s: 'A museum with wax figures is a ___.', o: ['wax museum', 'train station', 'supermarket', 'hospital'], why: 'The figures in it are made of wax.' },
            { t: 'tf', s: 'An alarm makes a loud noise when something is wrong.', a: true, why: 'That is why the security guard checks the alarms.' },
            { t: 'mcq', s: 'An ___ is something you go to see in a museum.', o: ['exhibit', 'alarm', 'job', 'vest'], why: 'The wax figures are exhibits.' },
        ],
    },
    {
        id: 'u1s3', icon: '🏙️', title: 'Word bank 3: words about town',
        teach: [
            { h: 'Two useful words', b: 'A break is a time to rest. To greet someone is to say hello to them.' },
            { h: 'Places in town', b: 'You get a haircut at the barbershop. You buy food at the supermarket. A building is one tall place with walls. A street has houses and cars on it. Your neighborhood is the area around your home. A city is a very big town.' },
        ],
        qs: [
            { t: 'match', s: 'Match each word with its meaning.', pairs: [['break', 'a time to rest'], ['greet', 'to say hello'], ['barbershop', 'you get a haircut here'], ['supermarket', 'you buy food here']], why: 'A break is a rest, and you greet someone when you say hello.' },
            { t: 'mcq', s: 'Which one is the biggest?', o: ['A city', 'A street', 'A neighborhood', 'A building'], why: 'A city is bigger than a neighborhood, a street or one building.' },
            { t: 'mcq', s: 'Our ___ has a park, a school and a supermarket.', o: ['neighborhood', 'building', 'street', 'city'], why: 'Your neighborhood is the area around your home.' },
            { t: 'mcq', s: 'Where do you go to get a haircut?', o: ['The barbershop', 'The supermarket', 'The hospital', 'The museum'], why: 'The barbershop is the place for a haircut.' },
        ],
    },
    {
        id: 'u1s4', icon: '⏰', title: 'Grammar: in, on and at',
        teach: [
            { h: 'Times and days', b: 'Use IN with the morning, the afternoon, the evening, and with months: in the morning, in May.' },
            { h: 'Days and hours', b: 'Use ON with days: on Monday, on Sundays. Use AT with the clock: at 7 o\'clock, at night.' },
            { h: 'Where things are', b: 'Behind, between and in front of tell you where a place is.', eg: 'The cars are between the school and the park.' },
        ],
        qs: [
            { t: 'mcq', s: 'I get to the museum ___ 7 o\'clock.', o: ['at', 'in', 'on', 'of'], why: 'We use at with the clock.' },
            { t: 'mcq', s: 'I have one break ___ the morning.', o: ['in', 'on', 'at', 'to'], why: 'We use in with the morning.' },
            { t: 'mcq', s: 'The museum is closed ___ Sundays.', o: ['on', 'in', 'at', 'to'], why: 'We use on with days.' },
            { t: 'mcq', s: 'The cars are ___ the school and the park.', o: ['between', 'behind', 'in front of', 'on'], why: 'Between means in the middle of two places.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['I', 'get', 'to', 'the', 'museum', 'at', '7', "o'clock"], why: 'The time goes at the end: at 7 o\'clock.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['The', 'museum', 'is', 'closed', 'on', 'Sundays'], why: 'We use on with days: on Sundays.' },
        ],
    },
    {
        id: 'u1s5', icon: '🔊', title: 'Phonics: the long a sound',
        teach: [
            { h: 'Long a says its name', b: 'You can spell the long a with a_e, as in cake, name, late and wake. You can also spell it with ay, as in play, say and May.' },
            { h: 'Listen', b: 'Short a: cat, map, hat. Long a: cake, play, name.', eg: 'Jake is never late to school.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which word has the long a sound?', o: ['cake', 'cat', 'cap', 'can'], why: 'Cake has a_e, so the a says its name.' },
            { t: 'mcq', s: 'Which word does NOT have the long a sound?', o: ['map', 'play', 'name', 'gate'], why: 'Map has a short a. Play, name and gate have the long a.' },
            { t: 'mcq', s: 'I like to ___ a cake with Mom.', o: ['bake', 'back', 'bat', 'bag'], why: 'Bake has the long a sound.' },
            { t: 'mcq', s: 'Which two words rhyme?', o: ['play and say', 'cake and cat', 'late and lot', 'name and nap'], why: 'Play and say both end with the ay sound.' },
        ],
    },
    {
        id: 'u1s6', icon: '📖', title: 'Reading: The Security Guard',
        teach: [
            { h: 'About the text', b: 'Mr. Rogers is the security guard at the wax museum. He starts early, he gets to the museum at 7 o\'clock, and the museum opens at 10. He checks the doors and the alarms, he takes lost things to Lost and Found, and he walks all over the museum. He works from Tuesday through Saturday. The museum is closed on Sundays.' },
            { h: 'Reading skill', b: 'Headings divide a text into parts. They tell you what each part is about.', eg: 'Heading: Do you have any breaks?' },
        ],
        qs: [
            { t: 'mcq', text: 'Meet Mr. Rogers. He is the security guard at the wax museum. He starts work early in the morning. He gets to the museum at 7 o\'clock. The museum opens at 10 o\'clock.', s: 'What time does Mr. Rogers get to the museum?', o: ['7 o\'clock', '10 o\'clock', '11 o\'clock', '3 o\'clock'], why: 'He gets to the museum at 7 o\'clock. The museum opens later, at 10.' },
            { t: 'mcq', text: 'Meet Mr. Rogers. He is the security guard at the wax museum. He starts work early in the morning. He gets to the museum at 7 o\'clock. The museum opens at 10 o\'clock.', s: 'What time does the museum open?', o: ['10 o\'clock', '7 o\'clock', '8 o\'clock', '9 o\'clock'], why: 'The text says the museum opens at 10.' },
            { t: 'mcq', s: 'Mr. Rogers works from Tuesday through ___.', o: ['Saturday', 'Sunday', 'Monday', 'Friday'], why: 'He says he only works from Tuesday through Saturday.' },
            { t: 'tf', s: 'Mr. Rogers walks all over the museum in his job.', a: true, why: 'He says, "Yes, I do! I walk all over the museum."' },
            { t: 'mcq', s: 'In the poem "Tom, Tom, the Baker\'s Son", what does Tom take?', o: ['Some bread', 'A cake', 'A pie', 'An apple'], why: 'Tom takes some bread and runs away.' },
        ],
    },
    ],
},
{
    id: 'u2', n: 2, icon: '🎉', color: '#ff5c8a',
    title: 'Why are celebrations important?',
    big: 'Big Question: Why are celebrations important?',
    sections: [
    {
        id: 'u2s1', icon: '🎂', title: 'Word bank 1: at a party',
        teach: [
            { h: 'Party words', b: 'At a birthday party there is a cake with candles. You light the candles, you make a wish, and you blow them out. There are balloons and candy, and you get a present.' },
            { h: 'The verb', b: 'To celebrate means to do something special for a happy day.', eg: 'We celebrate my birthday with a party.' },
        ],
        qs: [
            { t: 'mcq', s: 'You blow out the ___ on a birthday cake.', o: ['candles', 'balloons', 'presents', 'candy'], why: 'The candles go on the cake.' },
            { t: 'mcq', s: 'A ___ is a gift you give to someone.', o: ['present', 'candle', 'balloon', 'cake'], why: 'A present is a gift.' },
            { t: 'mcq', s: 'We ___ a birthday with a party, a cake and songs.', o: ['celebrate', 'light', 'invite', 'open'], why: 'To celebrate is to do something special for a happy day.' },
            { t: 'match', s: 'Match each word with what you do with it.', pairs: [['cake', 'you eat it at a party'], ['balloon', 'it is round and it floats'], ['candle', 'you light it'], ['present', 'you open it']], why: 'Each party thing has its own job.' },
        ],
    },
    {
        id: 'u2s2', icon: '💌', title: 'Word bank 2: birthday verbs',
        teach: [
            { h: 'Things you do', b: 'You invite your friends to a party. Your friends give you presents. You light the candles, you make a wish, and you open your presents.' },
            { h: 'Two useful words', b: 'To cover means to put something on top. A coin is a small piece of metal used as money.' },
        ],
        qs: [
            { t: 'mcq', s: 'I ___ my friends to my party.', o: ['invite', 'open', 'light', 'cover'], why: 'You invite people to a party.' },
            { t: 'mcq', s: 'You make a ___ before you blow out the candles.', o: ['wish', 'coin', 'noise', 'party'], why: 'Making a wish is part of the birthday tradition.' },
            { t: 'mcq', s: 'A ___ is a small piece of metal used as money.', o: ['coin', 'cake', 'candle', 'cover'], why: 'A coin is money.' },
            { t: 'mcq', s: '___ your eyes and hit the piñata.', o: ['Cover', 'Open', 'Light', 'Give'], why: 'You cover your eyes so you cannot see the piñata.' },
        ],
    },
    {
        id: 'u2s3', icon: '🔁', title: 'Grammar: always, usually, sometimes, never',
        teach: [
            { h: 'How often?', b: 'Always means every time. Usually means most of the time. Sometimes means now and then. Never means not at any time.' },
            { h: 'Word order', b: 'The adverb goes before the verb: I always eat noodles. She never does chores.', eg: 'I usually have a party on my birthday.' },
            { h: 'Pronouns', b: 'Subject pronouns do the action: I, you, he, she, it, we, they. Object pronouns come after the verb: me, you, him, her, it, us, them.', eg: 'Emilia is scared. She is scared. Emilia is with her mom and dad. Emilia is with them.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which sentence is right?', o: ['She never does chores.', 'She does never chores.', 'She never do chores.', 'Never she does chores.'], why: 'The adverb goes before the verb, and with she the verb takes -s.' },
            { t: 'mcq', s: 'I ___ eat noodles. (every time)', o: ['always', 'never', 'sometimes', 'usually'], why: 'Always means every time.' },
            { t: 'mcq', s: 'Emilia is with her mom and dad. Emilia is with ___.', o: ['them', 'they', 'her', 'him'], why: 'Them is the object pronoun for mom and dad.' },
            { t: 'mcq', s: 'Emilia is scared. ___ is scared.', o: ['She', 'He', 'It', 'They'], why: 'Emilia is a girl, so we use she.' },
            { t: 'mcq', s: 'My name is Gemma. ___ am celebrating my birthday. My parents give ___ presents.', o: ['I / me', 'Me / I', 'I / I', 'me / me'], why: 'I does the action, and me comes after the verb.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['I', 'always', 'eat', 'noodles'], why: 'Always goes before the verb.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['She', 'never', 'does', 'chores'], why: 'Never goes before the verb, and does takes the -s.' },
        ],
    },
    {
        id: 'u2s4', icon: '🪁', title: 'Phonics: the long i sound',
        teach: [
            { h: 'Long i says its name', b: 'Long i is spelled i_e (bike, kite, line, fine), igh (light, night) and y (fly, sky).' },
            { h: 'Listen', b: 'Short i: sit, big, pin. Long i: bike, light, sky.', eg: 'We fly our kites in the park.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which word has the long i sound?', o: ['bike', 'bit', 'big', 'bin'], why: 'Bike has i_e, so the i says its name.' },
            { t: 'mcq', s: 'Which word does NOT have the long i sound?', o: ['sit', 'kite', 'line', 'night'], why: 'Sit has a short i.' },
            { t: 'mcq', s: 'We fly our ___ in the park.', o: ['kites', 'kids', 'kits', 'kicks'], why: 'Kites is spelled with i_e and has the long i.' },
            { t: 'mcq', s: 'Which two words rhyme?', o: ['light and night', 'bike and back', 'fine and fan', 'pie and pin'], why: 'Light and night both end with the ight sound.' },
        ],
    },
    {
        id: 'u2s5', icon: '🌍', title: 'Reading: Birthdays Around the World',
        teach: [
            { h: 'Four children, four countries', b: 'Hong is from China. For his birthday his grandparents give him money, and his family always eats noodles, because long noodles mean a long life.' },
            { h: 'Canada and Germany', b: 'Michelle is from Canada. She usually has a party, and there is a coin in the cake: if you find it, you go first in all the party games. Her friends put butter on her nose for good luck. Uma is from Germany. She does no chores or homework on her birthday, the presents are on a table when she wakes up, and her family and friends come in the afternoon.' },
            { h: 'Mexico', b: 'Raúl is from Mexico. He always has a party with a piñata full of candy. You cover your eyes and hit the piñata with a stick, and when it falls, everybody runs to get the candy.' },
        ],
        qs: [
            { t: 'mcq', s: 'In China, what do long noodles mean?', o: ['A long life', 'Good luck', 'A big party', 'A new year'], why: 'Hong says long noodles represent a long life.' },
            { t: 'mcq', s: 'Where does Michelle live?', o: ['Canada', 'China', 'Germany', 'Mexico'], why: 'Michelle says, "I\'m from Canada."' },
            { t: 'mcq', text: 'My name is Uma. I\'m from Germany. My birthday is my favorite day of the year. I don\'t do any chores or homework! My family decorates the house. When I wake up, all the presents are on a table. In the afternoon, my friends and family come to celebrate.', s: 'When do Uma\'s friends and family come?', o: ['In the afternoon', 'In the morning', 'At night', 'After dinner'], why: 'The text says they come in the afternoon.' },
            { t: 'mcq', s: 'In Mexico, what is full of candy?', o: ['The piñata', 'The cake', 'The present', 'The balloon'], why: 'Raúl says piñatas are full of candy.' },
            { t: 'tf', s: 'In Canada, if you find the coin in the cake, you go first in all the party games.', a: true, why: 'That is what Michelle says.' },
            { t: 'mcq', s: 'Raúl hits the piñata with ___.', o: ['a stick', 'a bat', 'his hand', 'a spoon'], why: 'He covers his eyes and hits the piñata with a stick.' },
        ],
    },
    {
        id: 'u2s6', icon: '🔎', title: 'Reading: Emilia\'s New Year\'s Adventure',
        teach: [
            { h: 'The story', b: 'Emilia is bored at her parents\' New Year\'s Eve party. She loves detective games and wants to be a famous detective, so she takes her new binoculars and goes outside. She hears a noise and she is scared. She gets her flashlight and finds shoes, garden gloves and clothes all over the yard. Two red eyes look at her, so she runs in and calls the police.' },
            { h: 'The mystery', b: 'The police officer says people call every day because things disappear from their yards. Emilia points at the holes in the yard: the thieves are foxes! She helped to solve a real mystery.' },
            { h: 'Writing and oracy', b: 'An invitation tells a friend about a party: what it is, when it is and where it is. Synonyms are words with the same meaning, like big and large. When a classmate speaks, give positive feedback: "Great job!" "That\'s awesome!"' },
        ],
        qs: [
            { t: 'mcq', s: 'Why is Emilia bored at the party?', o: ['There is nothing for her to do', 'She does not like cake', 'She is tired', 'Her friends are not there'], why: 'She sits on the sofa looking out of the window because there is nothing to do.' },
            { t: 'mcq', s: 'What does Emilia want to be?', o: ['A famous detective', 'A police officer', 'A teacher', 'A dentist'], why: 'She loves detective games and wants to be a famous detective.' },
            { t: 'mcq', s: 'Who are the thieves in the yard?', o: ['Foxes', 'Dogs', 'Cats', 'Neighbors'], why: 'Emilia points at the holes and says, "The thieves are foxes!"' },
            { t: 'mcq', s: 'Emilia calls ___.', o: ['the police', 'her mom', 'her teacher', 'a neighbor'], why: 'She turns off her flashlight, runs into the house and calls the police.' },
            { t: 'mcq', s: 'What does Emilia use to look outside?', o: ['Binoculars', 'A flashlight', 'A camera', 'A mirror'], why: 'Her mom says, "Why don\'t you try out your new binoculars?"' },
            { t: 'mcq', s: 'Which word means the same as big?', o: ['Large', 'Small', 'Short', 'Slow'], why: 'Big and large are synonyms.' },
        ],
    },
    ],
},
{
    id: 'u3', n: 3, icon: '🍎', color: '#12b886',
    title: 'Why is food important?',
    big: 'Big Question: Why is food important?',
    sections: [
    {
        id: 'u3s1', icon: '🥗', title: 'Word bank 1: food',
        teach: [
            { h: 'Food words', b: 'Fruit and vegetables: banana, tomato, carrot, watermelon. Other foods: rice, pasta, a sandwich, ice cream, milk and yogurt. Sugar makes cakes and candy sweet.' },
            { h: 'Why we eat', b: 'Food gives us energy. Some foods are healthier than others. Fruits and vegetables give us vitamins and minerals.', eg: 'Carrots are healthy.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which one is a vegetable?', o: ['A carrot', 'A banana', 'Ice cream', 'Yogurt'], why: 'A carrot is a vegetable. A banana is a fruit.' },
            { t: 'mcq', s: 'Which food is made from milk?', o: ['Yogurt', 'Rice', 'Bread', 'A carrot'], why: 'Yogurt is a dairy product, so it is made from milk.' },
            { t: 'mcq', s: 'Which food has a lot of sugar?', o: ['Ice cream', 'A tomato', 'Rice', 'A carrot'], why: 'Ice cream, cookies, cupcakes and chocolate have a lot of sugar.' },
            { t: 'match', s: 'Match each food with its group.', pairs: [['banana', 'fruit'], ['carrot', 'vegetable'], ['milk', 'dairy product'], ['rice', 'grain']], why: 'Each food belongs to a group on the Healthy Eating plate.' },
        ],
    },
    {
        id: 'u3s2', icon: '🥖', title: 'Word bank 2: in the kitchen',
        teach: [
            { h: 'Making bread', b: 'You need flour to make bread. Flour comes from wheat. You mix the flour and the milk to make dough, and then you bake the dough in the oven. A small round bread is a bun.' },
            { h: 'On the table', b: 'You serve food on a plate, and you drink from a glass.', eg: 'Put the buns in the oven.' },
        ],
        qs: [
            { t: 'mcq', s: 'You bake bread in an ___.', o: ['oven', 'fridge', 'plate', 'glass'], why: 'An oven is hot, so you bake in it.' },
            { t: 'mcq', s: 'Flour is made from ___.', o: ['wheat', 'milk', 'sugar', 'eggs'], why: 'The farmer buys flour, and flour comes from wheat.' },
            { t: 'mcq', s: 'When you ___ flour and milk, you make dough.', o: ['mix', 'bake', 'open', 'cover'], why: 'You mix the flour and the milk to make dough.' },
            { t: 'mcq', s: 'A ___ is a flat, round dish used to serve food.', o: ['plate', 'glass', 'oven', 'bun'], why: 'A plate is a flat round dish. A glass is for drinks.' },
        ],
    },
    {
        id: 'u3s3', icon: '📦', title: 'Grammar: a lot of, some and any',
        teach: [
            { h: 'How much?', b: 'Use a lot of for a big number or a big amount: It\'s good to eat a lot of fruits and vegetables. Use some in a positive sentence: Have some dairy products every day.' },
            { h: 'Any in negatives', b: 'Use any in a negative sentence: There aren\'t any unhealthy foods on my plate.' },
            { h: 'How much or how many?', b: 'Use how much with things you cannot count: How much flour is there? Use how many with things you can count: How many eggs are there?' },
        ],
        qs: [
            { t: 'mcq', s: 'There aren\'t ___ unhealthy foods on my plate.', o: ['any', 'some', 'a lot', 'much'], why: 'We use any in a negative sentence.' },
            { t: 'mcq', s: 'Have ___ dairy products every day.', o: ['some', 'any', 'a', 'many'], why: 'We use some in a positive sentence.' },
            { t: 'mcq', s: 'It\'s good to eat ___ fruits and vegetables.', o: ['a lot of', 'any', 'much', 'a'], why: 'A lot of means a big amount.' },
            { t: 'mcq', s: '___ flour is there?', o: ['How much', 'How many', 'How long', 'How old'], why: 'Flour cannot be counted, so we use how much.' },
            { t: 'mcq', s: '___ eggs are there?', o: ['How many', 'How much', 'How long', 'How old'], why: 'Eggs can be counted, so we use how many.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['How', 'much', 'flour', 'is', 'there'], why: 'How much comes first, then the thing you cannot count.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['There', "aren't", 'any', 'unhealthy', 'foods', 'on', 'my', 'plate'], why: 'Any goes with the negative: there aren\'t any.' },
        ],
    },
    {
        id: 'u3s4', icon: '🛥️', title: 'Phonics: the long o sound',
        teach: [
            { h: 'Long o says its name', b: 'Long o is spelled o_e (home, bone, rose, cone), oa (boat, coat, goat) and ow (bow, snow, grow).' },
            { h: 'Listen', b: 'Short o: hot, dog, sock. Long o: home, boat, snow.', eg: 'Look at that big boat.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which word has the long o sound?', o: ['home', 'hot', 'hop', 'dog'], why: 'Home has o_e, so the o says its name.' },
            { t: 'mcq', s: 'Which word does NOT have the long o sound?', o: ['sock', 'boat', 'coat', 'bone'], why: 'Sock has a short o.' },
            { t: 'mcq', s: 'After school, we go ___.', o: ['home', 'hot', 'hop', 'hug'], why: 'Home has the long o sound.' },
            { t: 'mcq', s: 'Which two words rhyme?', o: ['boat and coat', 'bone and bun', 'home and ham', 'rose and rice'], why: 'Boat and coat both end with the oa sound.' },
        ],
    },
    {
        id: 'u3s5', icon: '📗', title: 'Reading: Healthy Eating',
        teach: [
            { h: 'The Healthy Eating Guide', b: 'Green section: fruits and vegetables give us vitamins and minerals. Yellow section: potatoes, bread, rice and pasta give us energy. Pink section: beans, fish, eggs and meat have protein, and protein helps our body work well and grow strong. Blue section: milk, cheese and yogurt are dairy products, with calcium and vitamin D for strong teeth and bones. Purple section: oils, like olive oil.' },
            { h: 'Sugar and water', b: 'Cookies, ice cream, cupcakes and chocolate have a lot of sugar, so eat only a small amount. Drink four to five glasses of water a day.' },
            { h: 'Apples and onions', b: 'Apples grow on trees. There are over 7,500 kinds, and apples float because they are 25% air. Onions are good for you because they have vitamins and nutrients. When you cut an onion, the oil inside comes out and turns into a gas, and the gas makes your eyes water.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which section of the guide gives us vitamins and minerals?', o: ['Fruits and vegetables', 'Potatoes and bread', 'Oils', 'Dairy products'], why: 'The green section, fruits and vegetables, gives vitamins and minerals.' },
            { t: 'mcq', s: 'Milk, cheese and yogurt help us to have ___.', o: ['strong teeth and bones', 'long hair', 'big eyes', 'good memory'], why: 'They have calcium and vitamin D, which help teeth and bones.' },
            { t: 'mcq', s: 'Why do apples float?', o: ['They are 25% air', 'They are very small', 'They have a lot of sugar', 'They grow on trees'], why: 'The text says apples float because they are 25% air.' },
            { t: 'mcq', s: 'How many kinds of apples are there?', o: ['Over 7,500', 'Over 750', 'Over 75', 'Over 75,000'], why: 'The text says there are over 7,500 different kinds of apples.' },
            { t: 'mcq', s: 'Why do your eyes water when you cut an onion?', o: ['A gas from the onion gets in your eyes', 'Onions are too hot', 'Onions are very big', 'You are sad'], why: 'The oil turns into a gas, and the gas makes your eyes water to wash it away.' },
            { t: 'tf', s: 'Foods like cookies and chocolate have a lot of sugar.', a: true, why: 'The text says these foods have a lot of sugar, so eat only a small amount.' },
        ],
    },
    {
        id: 'u3s6', icon: '🍞', title: 'Reading: The Little Bread Bun',
        teach: [
            { h: 'The story', b: 'A farmer buys a small bag of flour. His wife makes dough, bakes one bread bun, and the bun comes alive. In the forest the bun meets a rabbit and a bear. It sings, "I\'m a little bread bun, and I\'m made of wheat. I\'m nice and round, and I\'m good to eat!" The rabbit and the bear try to catch it, but it rolls away and escapes.' },
            { h: 'The clever fox', b: 'Then the bun meets a fox. The fox says he cannot hear the song well, so the bun comes closer and closer, and at last the bun hops into the fox\'s mouth. The fox gobbles him up.' },
            { h: 'Writing and oracy', b: 'Antonyms are words with opposite meanings, like hot and cold. A recipe tells you what you need and what to do, in order. Give your opinion with "I think ...", "I agree" or "I disagree".' },
        ],
        qs: [
            { t: 'mcq', s: 'What does the farmer buy at the store?', o: ['A small bag of flour', 'Some eggs', 'A cake', 'Some milk'], why: 'The farmer buys a small bag of flour.' },
            { t: 'mcq', s: 'What is the bread bun made of?', o: ['Wheat', 'Rice', 'Sugar', 'Corn'], why: 'In the song the bun says, "I\'m made of wheat."' },
            { t: 'mcq', s: 'Which animals try to catch the bun and cannot?', o: ['The rabbit and the bear', 'The fox and the cat', 'The dog and the hen', 'The cat and the dog'], why: 'The rabbit and the bear try, but the bun rolls away and escapes.' },
            { t: 'mcq', s: 'Who eats the little bread bun?', o: ['The fox', 'The bear', 'The rabbit', 'The farmer'], why: 'The fox tricks the bun into his mouth and gobbles him up.' },
            { t: 'tf', s: 'The little bread bun comes alive.', a: true, why: 'After it is baked, it starts to move and sing.' },
            { t: 'mcq', s: 'Which word is the opposite of hot?', o: ['Cold', 'Warm', 'Big', 'Sweet'], why: 'Cold and hot are antonyms.' },
        ],
    },
    ],
},
{
    id: 'u4', n: 4, icon: '🌋', color: '#ff9f1c',
    title: 'How does our planet change?',
    big: 'Big Question: How does our planet change?',
    sections: [
    {
        id: 'u4s1', icon: '⛰️', title: 'Word bank 1: our planet',
        teach: [
            { h: 'Places in nature', b: 'A river is water that flows. A lake is water with land all around it. A beach is the sand by the sea. A mountain is very high, a hill is smaller, and a volcano is a mountain with a hole at the top.' },
            { h: 'A volcano wakes up', b: 'When a volcano erupts, the earth shakes, ash and fire come out, and the volcano grows. A scientist studies the volcano. A crack is a very narrow space between two parts. Safe means not in danger.' },
        ],
        qs: [
            { t: 'mcq', s: 'What comes out of a volcano when it erupts?', o: ['Ash and fire', 'Rain and snow', 'Sand and shells', 'Leaves and flowers'], why: 'Ash and fire come out of the volcano.' },
            { t: 'mcq', s: 'A ___ is a very narrow space between two parts.', o: ['crack', 'hill', 'beach', 'lake'], why: 'A crack is a narrow space between two parts.' },
            { t: 'mcq', s: 'Which one is smaller, a hill or a mountain?', o: ['A hill', 'A mountain', 'They are the same', 'A volcano'], why: 'A mountain is much higher than a hill.' },
            { t: 'match', s: 'Match each nature word with its meaning.', pairs: [['river', 'water that flows'], ['lake', 'water with land all around it'], ['beach', 'the sand by the sea'], ['scientist', 'a person who studies things']], why: 'These are the nature words from the unit.' },
        ],
    },
    {
        id: 'u4s2', icon: '🌦️', title: 'Word bank 2: dry, wet and the weather',
        teach: [
            { h: 'Dry and wet', b: 'The dry season has no rain, so a stream can be almost dry. A herd is a big group of animals, and a waterhole is a place with water in it. When animals migrate, they travel to another place to find food or water.' },
            { h: 'What to wear', b: 'When it is sunny, wear sunglasses and shorts. When it is rainy, take an umbrella and a raincoat. When it is cold, wear a jacket or a sweatshirt.' },
        ],
        qs: [
            { t: 'mcq', s: 'When animals ___ , they travel to another place to find water or food.', o: ['migrate', 'grow', 'shake', 'greet'], why: 'To migrate is to travel to another place.' },
            { t: 'mcq', s: 'What do you take when it is rainy?', o: ['An umbrella', 'Sunglasses', 'Shorts', 'A fan'], why: 'An umbrella keeps the rain off you.' },
            { t: 'mcq', s: 'A big group of animals that move together is a ___.', o: ['herd', 'crack', 'stream', 'lake'], why: 'The elephants walk together in a herd.' },
            { t: 'mcq', s: 'What do you wear when it is sunny and hot?', o: ['Shorts and sunglasses', 'A raincoat and boots', 'A jacket and a hat', 'A sweatshirt and gloves'], why: 'Shorts and sunglasses are for sunny, hot days.' },
            { t: 'mcq', s: 'A ___ is a place where animals can drink.', o: ['waterhole', 'cornfield', 'volcano', 'beach'], why: 'The elephants walk for days to reach a waterhole.' },
        ],
    },
    {
        id: 'u4s3', icon: '⏳', title: 'Grammar: was, were, wasn\'t, weren\'t',
        teach: [
            { h: 'The past of to be', b: 'Use was and were for the past. I was, he was, she was, it was. You were, we were, they were.' },
            { h: 'The negative', b: 'Was not becomes wasn\'t, and were not becomes weren\'t.', eg: 'At first, the volcano was very active. The volcano wasn\'t very tall. The people were scared. The scientists weren\'t scared.' },
            { h: 'Questions', b: 'Were you the oldest elephant last year? No, I wasn\'t.', eg: 'Was the volcano tall? Yes, it was.' },
        ],
        qs: [
            { t: 'mcq', s: 'The people ___ scared when the volcano erupted.', o: ['were', 'was', 'is', 'are'], why: 'People is plural, so we use were.' },
            { t: 'mcq', s: 'The volcano ___ very tall at first.', o: ['wasn\'t', 'weren\'t', 'isn\'t', 'aren\'t'], why: 'The volcano is one thing, so we use wasn\'t.' },
            { t: 'mcq', s: 'The scientists ___ scared.', o: ['weren\'t', 'wasn\'t', 'isn\'t', 'don\'t'], why: 'The scientists is plural, so we use weren\'t.' },
            { t: 'mcq', s: '___ you the oldest elephant last year? No, I wasn\'t.', o: ['Were', 'Was', 'Are', 'Do'], why: 'With you we use were.' },
            { t: 'mcq', s: 'Long ago, on Joe\'s farm, the lake ___ small.', o: ['was', 'were', 'is', 'are'], why: 'The lake is one thing, so we use was.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['The', 'volcano', 'was', 'very', 'active'], why: 'The volcano is one thing, so we use was.' },
            { t: 'order', s: 'Put the words in the right order.', w: ['The', 'scientists', "weren't", 'scared'], why: 'The scientists is plural, so we use weren\'t.' },
        ],
    },
    {
        id: 'u4s4', icon: '🌊', title: 'Phonics: the long e sound',
        teach: [
            { h: 'Long e says its name', b: 'Long e is spelled ee (tree, see, deep), ea (beach, sea, eat) and e_e (these, evening).' },
            { h: 'Listen', b: 'Short e: bed, red, ten. Long e: tree, beach, me.', eg: 'Pete sits on the beach and sees the deep blue sea.' },
        ],
        qs: [
            { t: 'mcq', s: 'Which word has the long e sound?', o: ['tree', 'ten', 'bed', 'red'], why: 'Tree has ee, so the e says its name.' },
            { t: 'mcq', s: 'Which word does NOT have the long e sound?', o: ['pen', 'beach', 'sea', 'meet'], why: 'Pen has a short e.' },
            { t: 'mcq', s: 'She can read a book in a ___.', o: ['week', 'wick', 'wok', 'wag'], why: 'Week has the long e sound.' },
            { t: 'mcq', s: 'Which two words rhyme?', o: ['tree and see', 'beach and back', 'deep and dip', 'meat and mat'], why: 'Tree and see both end with the long e sound.' },
        ],
    },
    {
        id: 'u4s5', icon: '🌋', title: 'Reading: From Nothing to a Volcano',
        teach: [
            { h: 'The story', b: 'It is February 1943 in the town of Paricutin, in Mexico. Dionisio Pulido is a farmer. One night the earth begins to shake, and he thinks it is just an earthquake, so he goes back to sleep. A few days later he is working in his cornfield and he sees a crack on top of a small hill. The earth shakes again and gray ashes come out of the crack. He rides home, happy that his family is safe.' },
            { h: 'The volcano grows', b: 'The next day there is a small cone with fire and ashes. "It\'s a volcano!" says the mayor. In one day the volcano grows 50 metres. A few days later it is 150 metres tall, and scientists come to study it. In the first year it grows to over 330 metres and lava covers everything in the town. Only the church tower is visible. In 1952 the volcano stops growing and erupting.' },
            { h: 'Today', b: 'The volcano of Paricutin is not active today. It is 3,170 metres high from the level of the sea. The lava is cool and hard, and people visit the town and walk on the lava.' },
        ],
        qs: [
            { t: 'mcq', s: 'Where does the story take place?', o: ['In a small town in Mexico', 'On a beach in Canada', 'In a big city in China', 'On a mountain in Germany'], why: 'It happens in the town of Paricutin, in Mexico.' },
            { t: 'mcq', s: 'Who is Dionisio?', o: ['A farmer', 'A scientist', 'A mayor', 'A teacher'], why: 'Dionisio Pulido is a farmer.' },
            { t: 'mcq', s: 'What appears in the cornfield?', o: ['A hill with a crack', 'A big lake', 'A tall tree', 'A new house'], why: 'He sees a crack on top of a small hill in his cornfield.' },
            { t: 'mcq', s: 'How tall is the volcano after one day?', o: ['50 metres', '150 metres', '330 metres', '3,170 metres'], why: 'In one day the volcano grows 50 metres.' },
            { t: 'mcq', s: 'What is the lava like today?', o: ['Cool and hard', 'Hot and soft', 'Wet and cold', 'White and light'], why: 'The text says the lava is cool and hard, and people walk on it.' },
            { t: 'tf', s: 'In 1952 the volcano stops growing and erupting.', a: true, why: 'That is when it stopped.' },
        ],
    },
    {
        id: 'u4s6', icon: '🐘', title: 'Reading: Enitan\'s First Migration',
        teach: [
            { h: 'The story', b: 'Enitan is a baby elephant walking with her mother in the African savanna. The dry season is starting and the stream is almost dry, so the herd has to migrate to find water.' },
            { h: 'Questions and answers', b: 'Enitan asks, "Mother, why are you at the front?" Her mother says, "I\'m the oldest female elephant. I lead the herd." "Were you the oldest elephant last year?" "No, I wasn\'t. Last year, it was your Aunt Bamidele."' },
            { h: 'The long walk', b: 'The herd walks for twelve days and the waterhole they know has almost no water, because farmers used it for their crops. After two more days they reach a waterhole with water, and they drink and rest. Elephants have good memories, so they remember the way.' },
            { h: 'Writing and oracy', b: 'In a description you say what something is like: My favorite animal is the elephant. In a sentence the subject and the verb must agree: The elephant walks, not The elephant walk. When you do not understand, ask: "Can you repeat that?" "What\'s it like?"' },
        ],
        qs: [
            { t: 'mcq', s: 'Why do the elephants migrate?', o: ['To find water', 'To find a new home', 'To see the sea', 'To find food for the winter'], why: 'Each year they migrate to find water in the dry season.' },
            { t: 'mcq', s: 'Why is Enitan\'s mother at the front?', o: ['She is the oldest female and she leads the herd', 'She is the fastest', 'She is the tallest', 'She knows the farmer'], why: 'The oldest female elephant leads the herd.' },
            { t: 'mcq', s: 'Who was the oldest elephant last year?', o: ['Aunt Bamidele', 'Enitan\'s mother', 'Enitan', 'The baby elephant'], why: 'Her mother says, "Last year, it was your Aunt Bamidele."' },
            { t: 'mcq', s: 'How long does the herd walk before it arrives at the first waterhole?', o: ['Twelve days', 'Two days', 'One day', 'Twenty days'], why: 'After twelve days, the herd arrives at the waterhole.' },
            { t: 'mcq', s: 'Why is the first waterhole almost dry?', o: ['Farmers used the water for their crops', 'It is winter', 'The elephants drank it all', 'It is a new waterhole'], why: 'Mother explains that farmers used the water for their crops.' },
            { t: 'mcq', s: 'Which sentence is right?', o: ['The elephant walks to the water.', 'The elephant walk to the water.', 'The elephants walks to the water.', 'The elephant walking to the water.'], why: 'One elephant takes walks, and many elephants take walk.' },
        ],
    },
    ],
},
];

const BADGES = [
    { icon: '🌱', name: 'First step', need: 'Answer your first question' },
    { icon: '🔟', name: 'Ten questions', need: 'Answer 10 questions' },
    { icon: '💯', name: 'Hundred club', need: 'Answer 100 questions' },
    { icon: '🔥', name: 'Hot streak', need: 'Get 8 right in a row' },
    { icon: '🎯', name: 'Sharp shooter', need: 'Get 20 right in a row' },
    { icon: '🏘️', name: 'Unit 1 explorer', need: 'Finish all of Unit 1' },
    { icon: '🎉', name: 'Party planner', need: 'Finish all of Unit 2' },
    { icon: '🍎', name: 'Healthy eater', need: 'Finish all of Unit 3' },
    { icon: '🌋', name: 'Planet watcher', need: 'Finish all of Unit 4' },
    { icon: '🏆', name: 'All four units', need: 'Finish every unit' },
    { icon: '📝', name: 'Test taker', need: 'Take the big test' },
    { icon: '🥇', name: 'Test winner', need: 'Get 16 or more in the big test' },
    { icon: '🎮', name: 'Game starter', need: 'Play one game' },
    { icon: '🕹️', name: 'Game fan', need: 'Play five different games' },
    { icon: '🌟', name: 'Perfect unit', need: 'Get every question in a unit right' },
    { icon: '🪙', name: 'Coin collector', need: 'Collect 200 coins' },
];

const SHOP = [
    { icon: '🦁', name: 'Lion', price: 0 },
    { icon: '🐱', name: 'Cat', price: 10 },
    { icon: '🐶', name: 'Dog', price: 10 },
    { icon: '🐰', name: 'Rabbit', price: 15 },
    { icon: '🐼', name: 'Panda', price: 20 },
    { icon: '🦊', name: 'Fox', price: 25 },
    { icon: '🐸', name: 'Frog', price: 25 },
    { icon: '🐯', name: 'Tiger', price: 30 },
    { icon: '🐧', name: 'Penguin', price: 35 },
    { icon: '🦄', name: 'Unicorn', price: 50 },
    { icon: '🐲', name: 'Dragon', price: 60 },
    { icon: '🐘', name: 'Elephant', price: 70 },
    { icon: '🚀', name: 'Rocket', price: 80 },
    { icon: '🦸', name: 'Hero', price: 100 },
    { icon: '👑', name: 'Crown', price: 150 },
];

const GAMES = [
    { id: 'monster', name: 'Monster battle', icon: '👹', about: 'Answer right and hit the monster. Three wrong answers and it wins.', color: '#6c4cf1' },
    { id: 'rocket', name: 'Rocket race', icon: '🚀', about: 'Every right answer lifts the rocket. Reach the moon.', color: '#2d9cff' },
    { id: 'race', name: '60 second race', icon: '⚡', about: 'How many English questions can you answer in one minute?', color: '#ff9f1c' },
    { id: 'balloon', name: 'Pop the balloon', icon: '🎈', about: 'Pop the balloon with the word that fits the clue.', color: '#ff5c8a' },
    { id: 'memory', name: 'Memory cards', icon: '🃏', about: 'Turn two cards and match each word with its meaning.', color: '#6c4cf1' },
    { id: 'train', name: 'Word train', icon: '🚂', about: 'Load the wagons with the words in the right order.', color: '#12b886' },
    { id: 'spell', name: 'Spell it', icon: '🔤', about: 'Tap the letters in the right order to spell the word.', color: '#ff9f1c' },
    { id: 'odd', name: 'Odd one out', icon: '🧐', about: 'Three words belong together. Find the one that does not.', color: '#12b886' },
];
/* Word and meaning pairs for the memory game. */
const PAIRS = [
    { w: 'break', m: 'a time to rest' },
    { w: 'greet', m: 'to say hello' },
    { w: 'coin', m: 'money made of metal' },
    { w: 'cover', m: 'to put something on top' },
    { w: 'mix', m: 'to put things together' },
    { w: 'dough', m: 'what you make bread from' },
    { w: 'crack', m: 'a narrow space between two parts' },
    { w: 'safe', m: 'not in danger' },
    { w: 'migrate', m: 'to travel to find water or food' },
    { w: 'herd', m: 'a big group of animals' },
    { w: 'plate', m: 'a flat dish for food' },
    { w: 'glass', m: 'a container for drinks' },
    { w: 'present', m: 'a gift' },
    { w: 'ash', m: 'the gray powder from fire' },
    { w: 'stream', m: 'a very small river' },
    { w: 'exhibit', m: 'something you go to see' },
];

/* Clues for the balloon game: the first word is the right one. */
const CLUES = [
    { clue: 'a light you carry in your hand', words: ['flashlight', 'alarm', 'vest', 'exhibit', 'job', 'museum'] },
    { clue: 'a person who puts out fires', words: ['firefighter', 'doctor', 'conductor', 'farmer', 'scientist', 'baker'] },
    { clue: 'a time to rest', words: ['break', 'job', 'party', 'wish', 'crack', 'herd'] },
    { clue: 'to say hello', words: ['greet', 'cover', 'mix', 'open', 'light', 'give'] },
    { clue: 'money made of metal', words: ['coin', 'cake', 'candle', 'plate', 'glass', 'present'] },
    { clue: 'a gift', words: ['present', 'candle', 'balloon', 'cake', 'coin', 'dough'] },
    { clue: 'you bake bread in it', words: ['oven', 'fridge', 'plate', 'glass', 'shelf', 'basket'] },
    { clue: 'you drink from it', words: ['glass', 'plate', 'oven', 'bowl', 'spoon', 'fork'] },
    { clue: 'a big group of animals', words: ['herd', 'crack', 'stream', 'lake', 'hill', 'beach'] },
    { clue: 'a very small river', words: ['stream', 'lake', 'sea', 'beach', 'mountain', 'volcano'] },
    { clue: 'not in danger', words: ['safe', 'dry', 'wet', 'soft', 'cool', 'hard'] },
    { clue: 'a narrow space between two parts', words: ['crack', 'hill', 'lake', 'herd', 'beach', 'fire'] },
];

/* Words to spell, with a clue. */
const SPELL = [
    { w: 'cake', clue: 'You eat it on a birthday.' },
    { w: 'coin', clue: 'Money made of metal.' },
    { w: 'river', clue: 'Water that flows to the sea.' },
    { w: 'volcano', clue: 'A mountain that can erupt.' },
    { w: 'dough', clue: 'What you make bread from.' },
    { w: 'oven', clue: 'You bake in it.' },
    { w: 'break', clue: 'A time to rest.' },
    { w: 'glass', clue: 'You drink from it.' },
    { w: 'herd', clue: 'A big group of animals.' },
    { w: 'wheat', clue: 'Flour is made from it.' },
];

/* Sentences for the word train, already in the right order. */
const SENTENCES = [
    ['I', 'always', 'eat', 'noodles'],
    ['She', 'never', 'does', 'chores'],
    ['The', 'museum', 'is', 'closed', 'on', 'Sundays'],
    ['We', 'celebrate', 'my', 'birthday', 'with', 'a', 'party'],
    ['There', 'aren\'t', 'any', 'unhealthy', 'foods', 'on', 'my', 'plate'],
    ['How', 'much', 'flour', 'is', 'there'],
    ['The', 'volcano', 'was', 'very', 'active'],
    ['The', 'scientists', 'weren\'t', 'scared'],
    ['The', 'elephants', 'walk', 'to', 'the', 'waterhole'],
    ['I', 'invite', 'my', 'friends', 'to', 'the', 'party'],
];

/* Odd one out: the first word does not belong with the other three. */
const ODDS = [
    { o: ['cake', 'carrot', 'tomato', 'banana'], why: 'Cake is not a fruit or a vegetable.' },
    { o: ['doctor', 'hospital', 'train station', 'supermarket'], why: 'A doctor is a person. The others are places.' },
    { o: ['cover', 'cake', 'balloon', 'candle'], why: 'Cover is a verb. The others are things at a party.' },
    { o: ['river', 'volcano', 'mountain', 'hill'], why: 'A river is water. The others are high land.' },
    { o: ['oven', 'flour', 'dough', 'bread'], why: 'An oven is a machine. The others are things you bake with or bake.' },
    { o: ['always', 'Monday', 'Sunday', 'Tuesday'], why: 'Always tells you how often. The others are days.' },
    { o: ['herd', 'ash', 'fire', 'lava'], why: 'A herd is a group of animals. The others come from a volcano.' },
    { o: ['greet', 'break', 'coin', 'plate'], why: 'Greet is a verb. The others are things.' },
];

const ALL_SECTIONS = UNITS.flatMap((u) => u.sections.map((s) => ({ s, unit: u })));
const ALL_QUESTIONS = ALL_SECTIONS.flatMap((x) => x.s.qs.map((q) => ({ q, unit: x.unit.n, section: x.s.title })));
const MCQ = ALL_QUESTIONS.filter((x) => x.q.t === 'mcq' || x.q.t === 'tf');

function shuffle(list, seed) {
    const a = list.slice();
    let s = seed || 1;
    for (let i = a.length - 1; i > 0; i -= 1) {
        s = (s * 9301 + 49297) % 233280;
        const j = Math.floor((s / 233280) * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
    return a;
}

/* Rotates the options so the right one is not always in the same place. */
function optionsFor(q, index) {
    const shift = index % 4;
    const options = q.o.slice();
    for (let k = 0; k < shift; k += 1) options.push(options.shift());
    return { options: options, answer: (options.length - shift) % options.length };
}

const KE = { UNITS, BADGES, SHOP, GAMES, PAIRS, CLUES, SPELL, SENTENCES, ODDS, ALL_SECTIONS, ALL_QUESTIONS, MCQ, shuffle, optionsFor };
if (typeof window !== 'undefined') window.KE = KE;
if (typeof module !== 'undefined') module.exports = KE;
