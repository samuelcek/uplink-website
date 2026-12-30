/* Life Balance – všetky situácie, v slovenčine aj angličtine.
   Každý text je dvojica ["slovensky", "English"]. prompts = vek 13–17, 18–24, 25+.
   v = okamžitá zmena [energia, pohoda, vzťahy, ciele], later = zmena nasledujúceho dňa, echo = jej popis.
   day = deň v týždni (0 = pondelok … 6 = nedeľa).
   links (dole) = vety, ktoré nadväzujú na skoršiu voľbu. */
const cards=[

// 1. Pondelok 15:30 – Dve pozvania
{
  "day": 0,
  "time": "15:30",
  "title": ["Dve pozvania", "Two invitations"],
  "prompts": [
    ["Zajtra píšeš písomku. Niekto navrhuje spoločné učenie, iní idú na ihrisko.", "You have a test tomorrow. Some friends want to study together, others are heading to the court."],
    ["Blíži sa skúška. Spolužiaci sa učia v knižnici, kamaráti idú hrať basketbal.", "An exam is coming up. Classmates are studying at the library and friends are playing basketball."],
    ["Zajtra odovzdávaš návrh. Kolega ponúka pomoc, priatelia ťa volajú na basketbal.", "A proposal is due tomorrow. A colleague offers help and friends invite you to play basketball."]
  ],
  "answers": [
    {
      "label": ["Pôjdem si zahrať.", "Go play basketball."],
      "v": [-3, 4, 5, -6],
      "note": ["Na chvíľu vypneš. Príprava zostala na večer.", "You switch off for a while. The work is still there tonight."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Pripravím sa s niekým ďalším.", "Work with someone."],
      "v": [-3, -2, 4, 5],
      "note": ["Vo dvojici ste našli niečo, čo ti uniklo.", "A second pair of eyes caught something you missed."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Nájdem si tiché miesto a sústredím sa osamote.", "Find a quiet spot and focus alone."],
      "v": [-1, 1, -5, 7],
      "note": ["Máš hotový veľký kus práce. Ostatní zatiaľ odišli.", "You made real progress. The others have left for the day."],
      "later": null,
      "echo": []
    }
  ]
},

// 2. Pondelok 22:30 – Posledné kolo
{
  "day": 0,
  "time": "22:30",
  "title": ["Posledné kolo", "One last round"],
  "prompts": [
    ["Partia ešte hrá online. Ráno píšeš písomku a v poznámkach ti niečo chýba.", "Friends are still gaming online. Your test is tomorrow and your notes have a gap."],
    ["Spolubývajúci začínajú film. Ráno ťa čaká skúška a posledná téma nie je hotová.", "Your flatmates are starting a film. Your exam is tomorrow and one topic remains."],
    ["Priatelia začínajú online hru. Zajtrajšiemu návrhu ešte chýba záver.", "Friends are starting an online game. Tomorrow’s proposal still needs an ending."]
  ],
  "answers": [
    {
      "label": ["Ešte pol hodiny sa sústredím na prípravu.", "Spend another half hour preparing."],
      "v": [-2, -2, -2, 8],
      "note": ["Medzera je preč. Na oddych zostalo menej času.", "You filled the gap at the expense of downtime."],
      "later": [-3, 0, 0, 0],
      "echo": ["Kratšia noc sa pripomenula pri budíku.", "The alarm came too soon after that shorter night."]
    },
    {
      "label": ["Pridám sa k ostatným na jeden večer.", "Join the others for the evening."],
      "v": [-3, 2, 7, -4],
      "note": ["Spoločný večer priniesol veľa smiechu.", "You shared a lot of laughs."],
      "later": [-5, 0, 0, 0],
      "echo": ["Večer sa natiahol a ráno ti chýbala energia.", "The evening ran late and your energy dipped."]
    },
    {
      "label": ["Zaželám im dobrú noc a idem spať.", "Say goodnight and turn in."],
      "v": [6, 2, -2, -5],
      "note": ["Dnes už nič nedokončíš, ale máš čas vypnúť.", "You leave a task unfinished and wind down."],
      "later": [4, 0, 0, 0],
      "echo": ["Po dlhšej noci začínaš s väčšou energiou.", "A longer night gave you a head start."]
    }
  ]
},

// 3. Utorok 08:10 – Voľné miesto
{
  "day": 1,
  "time": "08:10",
  "title": ["Voľné miesto", "An empty seat"],
  "prompts": [
    ["Nová spolužiačka sedí cez prestávku sama. Ty si chceš ešte prejsť učivo.", "A new classmate is alone at break. You want to revise a bit more."],
    ["Na chodbe čaká nový študent zo zahraničia. Máš desať minút do skúšky.", "An international student is waiting alone. Your exam starts in ten minutes."],
    ["Nová kolegyňa sedí sama v kuchynke. O desať minút odovzdávaš návrh.", "A new colleague is alone in the kitchen. Your proposal is due in ten minutes."]
  ],
  "answers": [
    {
      "label": ["Prisadnem si a predstavím sa.", "Sit down and introduce myself."],
      "v": [-1, 1, 7, -5],
      "note": ["Máte prvú spoločnú tému. Čas na prípravu sa skrátil.", "You found common ground and used some prep time."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Pozdravím a dohodnem si stretnutie na obed.", "Say hello and suggest meeting at lunch."],
      "v": [-1, -2, 4, 3],
      "note": ["Zostal čas na prípravu aj nový záväzok.", "You have time to prepare and a new commitment."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Potrebujem ticho. Prejdem si poznámky.", "I need quiet. Review my notes."],
      "v": [2, 2, -5, 4],
      "note": ["Máš priestor pre seba. Príležitosť zoznámiť sa zatiaľ ušla.", "You have space to think. The chance to meet has passed for now."],
      "later": null,
      "echo": []
    }
  ]
},

// 4. Utorok 16:10 – Všetko naraz
{
  "day": 1,
  "time": "16:10",
  "title": ["Všetko naraz", "All at once"],
  "prompts": [
    ["Skupina chce, aby si do večera dokončil celý plagát. Máš aj tréning.", "Your group asks you to finish the entire poster tonight. You have practice too."],
    ["Tím ti nechal všetky snímky prezentácie. O hodinu sa začína tvoja zmena.", "Your team left you all the slides. Your shift starts in an hour."],
    ["Kolegovia chcú, aby si dokončil ich časť projektu. Doma už máš plány.", "Your colleagues ask you to finish their share of a project. You have plans at home."]
  ],
  "answers": [
    {
      "label": ["Vezmem to na seba a zmením svoje plány.", "Take it on and change my plans."],
      "v": [-5, -4, 4, 8],
      "note": ["Práca napreduje, no zvyšok dňa je plný.", "Work is moving, but your schedule is packed."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Navrhnem krátky hovor a rozdelíme si úlohy.", "Suggest a short call to split the work."],
      "v": [-3, -2, 4, 5],
      "note": ["Dohoda stála čas. Každý už vie, čo má robiť.", "It took time to agree. Everyone knows their part."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Vysvetlím, že dnes zvládnem len svoju časť.", "Explain I can only do my share today."],
      "v": [4, 4, -4, -3],
      "note": ["Chrániš si svoj čas. Tím musí upraviť plán.", "You protected your time. The team needs a new plan."],
      "later": null,
      "echo": []
    }
  ]
},

// 5. Utorok 20:45 – Všetci sú tam
{
  "day": 1,
  "time": "20:45",
  "title": ["Všetci sú tam", "Everyone’s there"],
  "prompts": [
    ["Na sociálnej sieti vidíš fotky spolužiakov z výletu. O pláne si nevedel.", "Classmates posted photos from a trip you hadn’t heard about."],
    ["V príbehoch vidíš večer spolužiakov na internáte. Pozvánka ti neprišla.", "Posts show your classmates hanging out in the dorm. You didn’t get an invite."],
    ["Na fotkách sú priatelia na večeri bez teba. Nevieš, ako sa dohodli.", "Friends posted photos from a dinner without you. You don’t know how it came together."]
  ],
  "answers": [
    {
      "label": ["Napíšem jednému človeku, že nabudúce rád prídem.", "Tell one person I’d love to join next time."],
      "v": [-1, -3, 7, 0],
      "note": ["Čakanie na odpoveď je zvláštne, ale dal si o sebe vedieť.", "Waiting feels awkward, but you reached out."],
      "later": [0, 3, 3, 0],
      "echo": ["Ráno prišla pozvánka na ďalšie stretnutie.", "An invite arrived for the next gathering."]
    },
    {
      "label": ["Odložím telefón a pustím si obľúbenú hudbu.", "Put my phone away and listen to music."],
      "v": [4, 4, -4, -2],
      "note": ["Získavaš tichší večer. Otázka ostáva otvorená.", "Your evening is quieter. The question stays open."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Pozriem si všetky príspevky, nech viem viac.", "Look through all the posts for context."],
      "v": [-3, -5, 2, 2],
      "note": ["Vieš, kde boli. Fotky stále nevysvetľujú, prečo si tam nebol.", "You know where they went. The photos don’t explain why you weren’t there."],
      "later": null,
      "echo": []
    }
  ]
},

// 6. Streda 07:40 – Obchádzka
{
  "day": 2,
  "time": "07:40",
  "title": ["Obchádzka", "The long way round"],
  "prompts": [
    ["Autobus do školy mešká. Dá sa ísť aj pešo cez park alebo počkať s partiou.", "The school bus is late. You can walk through the park or wait with friends."],
    ["Električka na fakultu má výpadok. Vedľa zastávky je park a kaviareň so spolužiakmi.", "The tram to campus is down. There’s a park nearby and classmates in a café."],
    ["Cesta do práce stojí. Môžeš ísť cez park, počkať s kolegami alebo vybaviť pár správ.", "Traffic has stopped. Walk through the park, wait with colleagues or catch up on messages."]
  ],
  "answers": [
    {
      "label": ["Prejdem sa cez park.", "Walk through the park."],
      "v": [-2, 7, -2, 1],
      "note": ["Po ceste si všímaš stromy a na chvíľu vypneš.", "You notice the trees and switch off for a few minutes."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Počkám s ostatnými.", "Wait with the others."],
      "v": [3, 1, 5, -6],
      "note": ["Nečakaná prestávka vás zblížila. Prichádzaš neskôr.", "You spent time together and arrived late."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Využijem čakanie na vybavenie správ.", "Use the wait to answer messages."],
      "v": [-2, -4, 2, 8],
      "note": ["Zoznam úloh sa skrátil. Ráno je však rušné.", "Your list got shorter. Your morning feels busy."],
      "later": null,
      "echo": []
    }
  ]
},

// 7. Streda 13:15 – Bez signálu
{
  "day": 2,
  "time": "13:15",
  "title": ["Bez signálu", "Out of reach"],
  "prompts": [
    ["Spolužiaci chcú cez obed vyskúšať polhodinu bez mobilu. Čakáš správu o tréningu.", "Classmates suggest a phone-free lunch. You expect a training update."],
    ["Kamaráti navrhujú obed bez mobilov. Čakáš správu o brigáde.", "Your friends suggest a phone-free lunch. You expect a message about a part-time job."],
    ["Kolegovia chcú obed bez obrazoviek. Čakáš zmenu času dnešného stretnutia.", "Colleagues suggest a screen-free lunch. You expect a meeting update."]
  ],
  "answers": [
    {
      "label": ["Vypnem si upozornenia až do konca obeda.", "Silence all alerts until lunch ends."],
      "v": [2, 4, 4, -5],
      "note": ["Počuješ celý príbeh pri stole. Novinky si musíš dobehnúť.", "You heard the whole story at lunch. You have updates to catch up on."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Nechám si len jedno dôležité upozornenie.", "Keep just one important alert on."],
      "v": [-1, 1, 2, 4],
      "note": ["Správa prišla načas a na chvíľu ťa vyrušila.", "The message came on time and briefly distracted you."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Dám si obed osamote a vybavím, čo treba.", "Eat on my own and sort things out."],
      "v": [3, -2, -5, 7],
      "note": ["Plány už máš potvrdené. Pri stole dnes chýbaš.", "Your plans are confirmed. The group misses you at lunch."],
      "later": null,
      "echo": []
    }
  ]
},

// 8. Štvrtok 16:00 – Nečakaná správa
{
  "day": 3,
  "time": "16:00",
  "title": ["Nečakaná správa", "An unexpected text"],
  "prompts": [
    ["Kamarát sa pohádal so spolužiakom a chce ti zavolať. Tréning sa začína o chvíľu.", "A friend had a row at school and wants to call. Practice starts soon."],
    ["Kamarát má za sebou ťažkú skúšku a potrebuje sa porozprávať. Ideš na brigádu.", "A friend needs to talk after a tough exam. You’re heading to work."],
    ["Blízky človek má za sebou ťažký deň a chce zavolať. Za chvíľu ti ide vlak.", "Someone close has had a rough day and wants to call. Your train leaves soon."]
  ],
  "answers": [
    {
      "label": ["Zavolám hneď a vypočujem si celý príbeh.", "Call now and hear the whole story."],
      "v": [-3, -2, 8, -5],
      "note": ["Na človeka si si našiel čas. Teraz sa ponáhľaš.", "You made time for them. Now you’re rushing."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Navrhnem presný čas večer.", "Suggest a specific time tonight."],
      "v": [0, -2, 3, 5],
      "note": ["Stíhaš svoj plán a večer ťa čaká hovor.", "You’re on schedule and have a call tonight."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Pošlem krátku hlasovú správu a opýtam sa, čo potrebuje.", "Send a voice note asking what they need."],
      "v": [-2, 1, 4, -2],
      "note": ["Vieš viac o tom, aká pomoc by sa hodila.", "You have a clearer idea of what would help."],
      "later": null,
      "echo": []
    }
  ]
},

// 9. Štvrtok 21:10 – Ticho alebo ruch
{
  "day": 3,
  "time": "21:10",
  "title": ["Ticho alebo ruch", "Quiet or company"],
  "prompts": [
    ["Po dlhom dni sa rozbieha triedny videohovor. Ešte nemáš zbalené veci na ráno.", "After a long day a class video call starts. Your bag isn’t packed yet."],
    ["Na internáte sa začína kvíz. Ráno skoro cestuješ a kufor je prázdny.", "A dorm quiz is starting. You leave early tomorrow and your suitcase is empty."],
    ["Priatelia ťa pozývajú na videohovor. Ráno vyrážaš na cestu a nemáš zbalené.", "Friends invite you to a video call. You’re travelling early and haven’t packed."]
  ],
  "answers": [
    {
      "label": ["Pobalím sa a večer ukončím skôr.", "Pack and call it an early night."],
      "v": [3, -2, -5, 6],
      "note": ["Veci sú pripravené. Spoločný večer ti ušiel.", "Your bag is ready. You missed the fun."],
      "later": [3, 2, 0, 0],
      "echo": ["Ráno odchádzaš bez zhonu.", "You leave without rushing."]
    },
    {
      "label": ["Pridám sa a balenie nechám na ráno.", "Join in and pack tomorrow."],
      "v": [-2, 3, 8, -5],
      "note": ["Večer ti zdvihol náladu.", "The evening lifted your spirits."],
      "later": [-3, -3, 0, 0],
      "echo": ["Pri skorom balení hľadáš posledné veci.", "You scramble to find things while packing early."]
    },
    {
      "label": ["Potrebujem pokoj. Ostatným napíšem a už len oddychujem.", "I need quiet. Send a message and relax."],
      "v": [6, 5, -3, -5],
      "note": ["Večer máš pre seba. Ráno bude tesné.", "The evening is yours. Tomorrow morning will be tight."],
      "later": null,
      "echo": []
    }
  ]
},

// 10. Piatok 15:45 – Kam pôjdeme?
{
  "day": 4,
  "time": "15:45",
  "title": ["Kam pôjdeme?", "Where should we go?"],
  "prompts": [
    ["Partia chce ísť do kina. Jeden spolužiak píše, že šetrí na školský výlet.", "Your group wants to see a film. A classmate is saving for a school trip."],
    ["Po skúške sa chystá platený bowling. Niekto už minul rozpočet na týždeň.", "The group plans bowling after exams. One friend has spent their weekly budget."],
    ["Priatelia rezervujú drahú večeru. Jeden z nich ti píše, že si ju nemôže dovoliť.", "Friends are booking an expensive dinner. One tells you privately they can’t afford it."]
  ],
  "answers": [
    {
      "label": ["Navrhnem celej skupine bezplatné stretnutie vonku.", "Suggest a free outdoor meet-up for everyone."],
      "v": [-4, 2, 8, -3],
      "note": ["Nikto nemusí vysvetľovať svoj rozpočet. Meníš plán za pochodu.", "Nobody has to explain their budget. You’re changing plans on the fly."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Ponúknem spoločnú prechádzku pred akciou.", "Offer a walk together beforehand."],
      "v": [-5, 1, 6, 1],
      "note": ["Máte čas spolu. Do dňa pribudol ďalší presun.", "You have time together and another trip to fit in."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Dodržím pôvodný plán a dohodnem iný deň vo dvojici.", "Keep the plan and arrange a separate day together."],
      "v": [2, -3, -2, 5],
      "note": ["Dnes nebude skupina kompletná. Máte ďalší termín.", "The group won’t be complete today. You have another date."],
      "later": null,
      "echo": []
    }
  ]
},

// 11. Piatok 21:30 – Ešte jedno video
{
  "day": 4,
  "time": "21:30",
  "title": ["Ešte jedno video", "One more video"],
  "prompts": [
    ["Po náročnom týždni si v posteli púšťaš videá. Zajtra máš pomôcť doma.", "You’re scrolling in bed after a busy school week. You promised to help at home tomorrow."],
    ["Po týždni skúšok pozeráš krátke videá. Ráno máš zmenu v práci.", "You’re watching clips after exam week. You have a morning shift."],
    ["Po práci pozeráš videá na gauči. Ráno si sľúbil pomoc pri sťahovaní.", "You’re watching videos on the sofa after work. You promised to help someone move tomorrow."]
  ],
  "answers": [
    {
      "label": ["Vyberiem tri videá a pošlem ich kamarátom.", "Pick three videos and share them with friends."],
      "v": [-2, 2, 4, -2],
      "note": ["V chate sa rozbehli vtipy.", "Jokes fill the group chat."],
      "later": [-3, 0, 2, 0],
      "echo": ["Odpovede ťa bavili dlhšie, než si čakal.", "The replies kept you up longer than expected."]
    },
    {
      "label": ["Odložím telefón a ukončím deň.", "Put the phone away and end the day."],
      "v": [6, 3, -3, -2],
      "note": ["Večer sa končí v tichu.", "Your evening ends quietly."],
      "later": [3, 0, 0, 0],
      "echo": ["Ráno je vstávanie ľahšie.", "Getting up feels easier."]
    },
    {
      "label": ["Využijem zvyšok večera na prípravu vecí.", "Get things ready for tomorrow."],
      "v": [-2, -1, -2, 8],
      "note": ["Máš všetko poruke. Oddych bol krátky.", "Everything is ready. Rest was brief."],
      "later": [0, 3, 0, 0],
      "echo": ["Ráno nemusíš nič zháňať.", "No last-minute scramble this morning."]
    }
  ]
},

// 12. Sobota 14:00 – Za mesto
{
  "day": 5,
  "time": "14:00",
  "title": ["Za mesto", "Out of town"],
  "prompts": [
    ["Kamaráti chcú ísť na kopec. Jeden musí byť doma o štvrtej a bojí sa, že to nestihne.", "Friends want to hike up a hill. One needs to be home by four and is worried about time."],
    ["Na výlete chce partia dôjsť až na vrchol. Posledný autobus ide skôr, ako ste čakali.", "Your group wants to reach the summit. The last bus is earlier than expected."],
    ["Na rodinnom výlete niekomu dochádza energia. K rozhľadni zostáva ešte hodina.", "Someone on your family walk is tired. The lookout is still an hour away."]
  ],
  "answers": [
    {
      "label": ["Navrhnem krátky okruh, ktorý zvládneme všetci.", "Suggest a short loop everyone can manage."],
      "v": [-2, 3, 5, -4],
      "note": ["Zostávate spolu a meníte pôvodný cieľ.", "You stay together and adapt the goal."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Zostaneme na lúke a dáme si pauzu.", "Stay in the meadow and take a break."],
      "v": [7, 4, -2, -6],
      "note": ["Naberáš sily, no časť skupiny chcela ísť ďalej.", "You recharge, though some wanted to go further."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Pozriem mapu a nájdem bližšiu vyhliadku s cestou späť.", "Check the map for a closer viewpoint and a route back."],
      "v": [-3, -2, 3, 7],
      "note": ["Našiel sa nový cieľ. Plánovanie ťa stálo sily.", "You found a new goal. Planning took energy."],
      "later": null,
      "echo": []
    }
  ]
},

// 13. Sobota 20:10 – Fotka pre všetkých?
{
  "day": 5,
  "time": "20:10",
  "title": ["Fotka pre všetkých?", "A photo for everyone?"],
  "prompts": [
    ["Z dneška máte výbornú fotku. Spolužiak na nej nechce byť na sociálnej sieti.", "Today’s photo looks great. A classmate in it doesn’t want to be on social media."],
    ["Skupina chce zverejniť fotku z výletu. Jeden človek si neželá byť na zábere.", "The group wants to post a trip photo. One person doesn’t want to appear."],
    ["Priatelia chcú dať zábery z výletu na internet. Jeden z nich si nepraje byť na fotkách.", "Friends want to post pictures of the trip. One prefers not to be in photos online."]
  ],
  "answers": [
    {
      "label": ["Vyberiem záber krajiny bez ľudí.", "Pick a landscape with nobody in it."],
      "v": [-1, 3, 2, 1],
      "note": ["Výhľad pripomenie deň aj bez portrétov.", "The view brings the day back without portraits."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Nechám fotky v mobile a zavolám kamarátovi.", "Keep the photos private and call a friend."],
      "v": [-3, 1, 7, -3],
      "note": ["Máte spoločnú spomienku aj bez príspevku.", "You share the memory without a post."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Dnes nič nezverejním. Radšej si oddýchnem.", "Post nothing today and get some rest."],
      "v": [6, 2, -3, -2],
      "note": ["Rešpektuješ súkromie a získavaš voľný večer.", "You respect privacy and get a free evening."],
      "later": null,
      "echo": []
    }
  ]
},

// 14. Nedeľa 15:00 – Tvoj nápad
{
  "day": 6,
  "time": "15:00",
  "title": ["Tvoj nápad", "Your idea"],
  "prompts": [
    ["Trieda hľadá nápad na spoločné popoludnie zadarmo. Čo navrhneš?", "Your class needs a free afternoon activity. What do you suggest?"],
    ["Študentský klub hľadá bezplatný program pre nových ľudí v meste. Čo navrhneš?", "A student club wants a free activity for newcomers. What do you suggest?"],
    ["V susedstve plánujete prvé stretnutie bez rozpočtu. Čím začneš?", "Your neighbours are planning a first meet-up with no budget. Where do you start?"]
  ],
  "answers": [
    {
      "label": ["Nakreslím mapu krátkej prechádzky.", "Draw a map for a short walk."],
      "v": [-4, 3, -1, 6],
      "note": ["Trasa je hotová. Zatiaľ nevieš, komu vyhovuje.", "The route is ready. You don’t yet know who it suits."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Spýtam sa ostatných, čo im bráni prísť.", "Ask others what might stop them joining."],
      "v": [-2, -2, 7, 3],
      "note": ["Zisťuješ, že viacerí potrebujú skorší začiatok.", "You learn that several people need an earlier start."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Navrhnem tiché miesto v parku a jednoduchú hru.", "Suggest a quiet spot in the park and a simple game."],
      "v": [2, 4, -2, -2],
      "note": ["Máš jednoduchý nápad. Treba ešte dohodnúť podrobnosti.", "You have a simple idea. Details remain open."],
      "later": null,
      "echo": []
    }
  ]
},

// 15. Nedeľa 20:30 – Posledná hodina
{
  "day": 6,
  "time": "20:30",
  "title": ["Posledná hodina", "The final hour"],
  "prompts": [
    ["Zajtra opäť začína škola. Máš poslednú voľnú hodinu. Čo si vyberieš?", "School starts again tomorrow. How will you spend your last free hour?"],
    ["Zajtra ťa čakajú prednášky aj brigáda. Ako využiješ poslednú hodinu večera?", "Classes and work tomorrow. How do you spend the last hour tonight?"],
    ["Pred tebou je plný pracovný týždeň. Komu alebo čomu venuješ poslednú hodinu?", "A busy working week lies ahead. Who or what gets your last free hour?"]
  ],
  "answers": [
    {
      "label": ["Pripravím si pondelok a spíšem priority.", "Get ready for Monday and list my priorities."],
      "v": [-2, 2, -3, 7],
      "note": ["Nový týždeň má jasný začiatok.", "Next week has a clear starting point."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Zavolám niekomu, koho som dlho nepočul.", "Call someone I haven’t heard from in a while."],
      "v": [-2, 2, 6, -4],
      "note": ["Obnovuješ kontakt, ktorý ti chýbal.", "You revive a connection you missed."],
      "later": null,
      "echo": []
    },
    {
      "label": ["Vypnem obrazovky a doprajem si ticho.", "Switch off my screens and enjoy the quiet."],
      "v": [6, 5, -4, -4],
      "note": ["Poslednú hodinu máš pre seba.", "You keep the last hour for yourself."],
      "later": null,
      "echo": []
    }
  ]
}
];

// kľúč = poradie situácie od 0; hodnota = [od ktorej situácie závisí, [text pre voľbu A, B, C]]
const links={
 1:[0,[
 ['Po basketbale ti zostalo na prípravu menej času.','Basketball left you less time to prepare.'],
 ['Pri spoločnej príprave ste našli slabé miesto.','Your study partner helped spot a gap.'],
 ['Veľká časť práce je za tebou.','Most of the work is behind you.']]],
 4:[2,[
 ['Na fotke spoznávaš aj človeka z ranného rozhovoru.','You recognise the person you spoke to this morning in a photo.'],
 ['Na obede sa o týchto plánoch nikto nezmienil.','Nobody mentioned these plans at lunch.'],
 ['Dnes sa ti ešte nepodarilo porozprávať s ostatnými.','You haven’t had much time to chat today.']]],
 8:[7,[
 ['Po dlhom telefonáte ti zostalo menej času pre seba.','The long phone call left you less time to yourself.'],
 ['Dohodnutý večerný hovor sa práve skončil.','The call you arranged for tonight has just ended.'],
 ['Na tvoju hlasovú správu prišlo krátke poďakovanie.','You got a quick thank-you for your voice note.']]],
 13:[9,[
 ['V piatok sa podarilo stretnúť zadarmo. Čo z toho sa hodí aj dnes?','Friday’s free meet-up worked out. What could you reuse today?'],
 ['Piatková prechádzka fungovala aj bez peňazí.','Friday’s walk worked without spending anything.'],
 ['V piatok sa celá skupina nestretla. Dnes to môže byť inak.','On Friday the group couldn’t all meet. Today could be different.']]]
 };
