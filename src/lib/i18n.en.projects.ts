/** English for the flagship projects and item pictures. */
export const dictProjects: Record<string, string> = {
  "Gari la Roboti Linalokwepa Vizuizi": "Obstacle-Avoiding Robot Car",
  "Gari dogo linalojiendesha lenyewe: linaona kizuizi mbele yake kwa sensor ya ultrasonic, linasimama, linaangalia pande zote mbili na kuchagua njia iliyo wazi.":
    "A small self-driving car: it sees an obstacle ahead with an ultrasonic sensor, stops, looks left and right, and picks the clear path.",
  Robotiki: "Robotics",
  "Mwanzo hadi Kati": "Beginner to Intermediate",
  "Siku 2–3": "2–3 days",
  "Gari lililokamilika: Arduino, motor driver na breadboard juu ya chasisi":
    "The finished car: Arduino, motor driver and breadboard on the chassis",
  "Wanafunzi wakiunganisha na ku-solder nyaya za gari": "Students wiring and soldering the car",
  "Benchi la kazi: magari kadhaa yakijengwa na kupimwa":
    "The workbench: several cars being built and tested",
  "Sensor ya ultrasonic HC-SR04: ‘macho’ ya gari": "HC-SR04 ultrasonic sensor: the car's ‘eyes’",
  "Motors za DC zenye gia zinazoendesha magurudumu": "Geared DC motors that drive the wheels",
  "Arduino Uno: ubongo unaofanya maamuzi": "Arduino Uno: the brain that makes decisions",
  "Huu ni mradi bora wa kwanza kwa yeyote anayetaka kuingia kwenye robotiki. Kwa vifaa vichache na vya bei nafuu, unajenga gari linalofanya maamuzi lenyewe bila mtu kulishika.":
    "This is the best first project for anyone getting into robotics. With a few low-cost parts, you build a car that makes its own decisions without anyone holding it.",
  "Sensor ya ultrasonic hutuma sauti isiyosikika na kupima muda inaporudi baada ya kugonga kitu. Arduino hubadilisha muda huo kuwa umbali kwa sentimita. Kizuizi kikiwa karibu kuliko sentimita 20, gari husimama, hurudi nyuma kidogo, hugeuza sensor kushoto na kulia, kisha huenda upande wenye nafasi kubwa zaidi.":
    "The ultrasonic sensor sends out an inaudible sound and measures how long it takes to bounce back off an object. The Arduino turns that time into a distance in centimetres. When an obstacle is closer than 20 cm, the car stops, backs up a little, turns the sensor left and right, then drives towards the side with more space.",
  "Mradi unaunganisha elektroniki, programu na ufundi: unajifunza kuunganisha saketi, kuandika code ya Arduino, kudhibiti motors kwa PWM na kutatua matatizo halisi gari linapokataa kufanya unachotaka.":
    "The project brings together electronics, programming and mechanics: you learn to wire circuits, write Arduino code, control motors with PWM and solve real problems when the car refuses to do what you want.",
  "Kwa nini mradi huu ni muhimu": "Why this project matters",
  "Magari yanayojiendesha, roboti za maghala na hata mashine za kufagia nyumbani zote zinatumia wazo hili hili: kuhisi mazingira, kufanya uamuzi na kutenda. Ukilielewa kwenye gari dogo, umeelewa msingi wa robotiki yote.":
    "Self-driving cars, warehouse robots and even robot vacuum cleaners all use this same idea: sense the surroundings, decide and act. Understand it on a small car and you understand the foundation of all robotics.",
  Kuhisi: "Sense",
  "HC-SR04 hupima umbali wa kitu kilicho mbele mara 20 kwa sekunde.":
    "The HC-SR04 measures the distance to whatever is ahead 20 times a second.",
  Kufikiri: "Think",
  "Arduino hulinganisha umbali na kiwango cha usalama (mf. sm 20) na kuamua: endelea, simama au geuka.":
    "The Arduino compares the distance with a safety limit (e.g. 20 cm) and decides: keep going, stop or turn.",
  "Kuangalia pande": "Look around",
  "Servo huzungusha sensor kushoto na kulia; Arduino huchagua upande wenye nafasi kubwa.":
    "A servo swings the sensor left and right; the Arduino picks the side with more space.",
  Kutenda: "Act",
  "Motor driver L298N hupokea amri na kuendesha motors mbele, nyuma au kugeuka, kwa kasi inayodhibitiwa na PWM.":
    "The L298N motor driver takes the command and drives the motors forward, backward or turning, at a speed set by PWM.",
  "Hujiendesha lenyewe": "Drives itself",
  "Hakuna remote: gari huamua njia lenyewe kwa wakati halisi.":
    "No remote: the car chooses its path on its own, in real time.",
  "Kasi inayodhibitiwa": "Controlled speed",
  "PWM hupunguza kasi karibu na vizuizi na kuongeza kwenye njia wazi.":
    "PWM slows the car near obstacles and speeds it up on a clear path.",
  "Linaweza kuongezewa": "Easy to extend",
  "Ongeza Bluetooth (HC-05) kuliendesha kwa simu, au sensor za mstari kulifanya lifuate mstari.":
    "Add Bluetooth (HC-05) to drive it from a phone, or line sensors to make it follow a line.",
  "Jaribu kwanza mtandaoni": "Try it online first",
  "Endesha toleo lake kwenye Maabara ya Simulation kabla ya kununua kifaa chochote.":
    "Drive a version of it in the Simulation Lab before buying any parts.",
  "Arduino Uno R3 + kebo ya USB": "Arduino Uno R3 + USB cable",
  "Ubongo wa gari": "The car's brain",
  "Sensor ya ultrasonic HC-SR04": "HC-SR04 ultrasonic sensor",
  "Kupima umbali wa vizuizi": "Measures distance to obstacles",
  "Servo motor SG90": "SG90 servo motor",
  "Kugeuza sensor kushoto na kulia": "Turns the sensor left and right",
  "Motor driver L298N": "L298N motor driver",
  "Kuendesha motors kwa nguvu ya kutosha": "Drives the motors with enough power",
  "Motors za DC zenye gia + magurudumu": "Geared DC motors + wheels",
  "Kusukuma gari": "Push the car",
  "Chasisi ya gari + gurudumu la mbele": "Car chassis + front caster wheel",
  "Mwili wa gari": "The car's body",
  "Betri 18650 (3.7V) + kishikio": "18650 battery (3.7V) + holder",
  "Nguvu ya motors na Arduino": "Power for the motors and Arduino",
  "Breadboard ndogo + jumper wires": "Mini breadboard + jumper wires",
  "Kuunganisha bila solder": "Connect without soldering",
  "Swichi ya kuwasha/kuzima": "On/off switch",
  "Kudhibiti nguvu": "Controls power",
  "Mashindano ya robotiki ya shule na vyuo": "School and university robotics competitions",
  "Mradi wa mwisho wa mwaka kwa wanafunzi wa uhandisi":
    "Final-year project for engineering students",
  "Msingi wa roboti za maghala na usafirishaji": "The basis of warehouse and delivery robots",
  "Kufundishia sensor, motors na programu kwa vitendo":
    "Teaching sensors, motors and programming hands-on",
  "Kusoma sensor ya ultrasonic na kuhesabu umbali":
    "Reading an ultrasonic sensor and calculating distance",
  "Kudhibiti motors za DC kwa motor driver na PWM":
    "Controlling DC motors with a motor driver and PWM",
  "Kutumia servo motor": "Using a servo motor",
  "Kuandika logic ya maamuzi (if / else) kwenye Arduino":
    "Writing decision logic (if / else) on Arduino",
  "Kugawa nguvu ya betri kwa usalama": "Distributing battery power safely",
  "Kutatua matatizo ya mzunguko na code": "Troubleshooting circuits and code",
  "HC-SR04": "HC-SR04",
  "Umbali wa kizuizi": "Obstacle distance",
  "Servo SG90": "Servo SG90",
  "Kuangalia kushoto/kulia": "Looks left/right",
  "Arduino Uno": "Arduino Uno",
  "Hufanya maamuzi": "Makes decisions",
  L298N: "L298N",
  "Motor driver": "Motor driver",
  "Motors 2 za DC": "2 DC motors",
  "Mbele, nyuma, kugeuka": "Forward, back, turn",
  "Betri 2 × 18650 (7.4V) → L298N → 5V kwa Arduino":
    "2 × 18650 batteries (7.4V) → L298N → 5V for the Arduino",
  "Hiari: Bluetooth HC-05 kuendesha kwa simu": "Optional: Bluetooth HC-05 to drive from a phone",
  "Mfumo wa Umwagiliaji Janja (Smart Irrigation)": "Smart Irrigation System",
  "Mfumo unaotumia nishati ya jua, unaopima unyevu wa udongo na hali ya hewa, kisha unamwagilia shamba lenyewe kwa kiasi sahihi — na unadhibitiwa kwa simu kutoka popote.":
    "A solar-powered system that measures soil moisture and the weather, then waters the farm by itself with the right amount — and is controlled by phone from anywhere.",
  "IoT na Kilimo": "IoT & Agriculture",
  "Kati hadi Juu": "Intermediate to Advanced",
  "Wiki 1–2": "1–2 weeks",
  "Mfano wa mfumo shambani: paneli ya jua, kidhibiti na valvu ya maji":
    "Example system in the field: solar panel, controller and water valve",
  "Mfano wetu wa kidhibiti cha IoT ukipimwa maabarani":
    "Our IoT controller prototype being tested in the lab",
  "ESP32: inapima sensor na kuwasiliana kwa Wi-Fi": "ESP32: reads the sensors and talks over Wi-Fi",
  "Kujaribu saketi ya sensor na relay kwenye breadboard":
    "Testing the sensor and relay circuit on a breadboard",
  "Wakulima wengi humwagilia kwa kukisia: mara nyingine maji yanazidi na kupotea, mara nyingine mimea inakosa maji wakati wa jua kali. Mfumo huu unaondoa kukisia kwa kupima udongo wenyewe.":
    "Many farmers water by guesswork: sometimes too much water is wasted, sometimes plants go dry in the hot sun. This system removes the guesswork by measuring the soil itself.",
  "Sensor za unyevu zilizozikwa karibu na mizizi hutuma vipimo kwa kidhibiti cha ESP32 kila baada ya dakika chache. Udongo ukikauka chini ya kiwango ulichoweka, kidhibiti hufungua valvu ya maji au kuwasha pampu kupitia relay, na kufunga tena unyevu unapofikia kiwango sahihi. Kikiona mvua inanyesha, kinaahirisha umwagiliaji.":
    "Moisture sensors buried near the roots send readings to an ESP32 controller every few minutes. When the soil dries below the level you set, the controller opens the water valve or starts the pump through a relay, and closes it again once the moisture is right. If it detects rain, it postpones watering.",
  "Mfumo unajitegemea kwa nishati: paneli ndogo ya jua huchaji betri mchana, hivyo unafanya kazi hata shamba lisilo na umeme. Kwa Wi-Fi au moduli ya GSM, mkulima anaona hali ya shamba kwenye simu, anapokea ujumbe (SMS) na anaweza kuwasha au kuzima maji kutoka mbali.":
    "The system powers itself: a small solar panel charges a battery during the day, so it works even on farms without electricity. Over Wi-Fi or a GSM module, the farmer sees the farm's condition on a phone, receives SMS alerts and can turn the water on or off remotely.",
  "Toleo la ‘AI’ linajifunza kutokana na historia ya vipimo: linatabiri lini udongo utakauka kulingana na joto na unyevu wa hewa, na kupanga kumwagilia mapema asubuhi au jioni ambapo maji machache hupotea kwa mvuke.":
    "The ‘AI’ version learns from past readings: it predicts when the soil will dry out based on temperature and humidity, and schedules watering early in the morning or evening when less water is lost to evaporation.",
  "Tatizo tunalotatua": "The problem we solve",
  "Maji ni gharama na ni haba hasa kipindi cha kiangazi. Kumwagilia kwa mkono kunachukua muda na nguvu, na mara nyingi si kwa wakati sahihi. Mfumo janja unaweza kupunguza matumizi ya maji kwa kiasi kikubwa huku mavuno yakiboreka, kwa sababu kila mmea unapata maji unapoyahitaji.":
    "Water is costly and scarce, especially in the dry season. Watering by hand takes time and effort, and is often not at the right time. A smart system can cut water use significantly while improving yields, because each plant gets water when it needs it.",
  Kupima: "Measure",
  "Sensor za unyevu wa udongo, joto na unyevu wa hewa (DHT22) na sensor ya mvua hupima shamba.":
    "Soil moisture sensors, a temperature and humidity sensor (DHT22) and a rain sensor monitor the farm.",
  Kuchambua: "Analyse",
  "ESP32 hulinganisha vipimo na viwango vya zao husika na kutabiri hitaji la maji.":
    "The ESP32 compares the readings with the levels for the crop and predicts how much water is needed.",
  Kumwagilia: "Water",
  "Relay hufungua valvu ya solenoid au kuwasha pampu; hufunga udongo ukishalowa vya kutosha.":
    "A relay opens the solenoid valve or starts the pump, and closes it once the soil is wet enough.",
  Kujulisha: "Notify",
  "Vipimo vinatumwa kwenye dashibodi ya simu kupitia Wi-Fi au GSM; mkulima anapokea SMS na anaweza kudhibiti kwa mbali.":
    "Readings are sent to a phone dashboard over Wi-Fi or GSM; the farmer gets SMS alerts and can control it remotely.",
  "Nishati ya jua": "Solar powered",
  "Paneli ya jua na betri: hakuna gharama ya umeme, linafaa shamba lolote.":
    "Solar panel and battery: no electricity bill, works on any farm.",
  "Bila waya": "Wireless",
  "Vidhibiti vinawasiliana kwa wireless; hakuna nyaya ndefu shambani.":
    "Controllers talk wirelessly; no long cables across the field.",
  "Udhibiti kwa simu": "Phone control",
  "Ona unyevu wa udongo, washa au zima maji, na upate taarifa popote ulipo.":
    "See soil moisture, turn water on or off and get alerts wherever you are.",
  "Hustahimili hali ya hewa": "Weatherproof",
  "Kisanduku kisichopitisha maji na vumbi (IP65+) kwa mvua na jua kali.":
    "A water- and dust-proof enclosure (IP65+) for rain and strong sun.",
  "Maeneo mengi": "Multiple zones",
  "Valvu kadhaa zinaweza kudhibitiwa na kidhibiti kimoja: kila sehemu ya shamba kwa ratiba yake.":
    "Several valves can be run by one controller: each part of the farm on its own schedule.",
  Hujifunza: "Learns",
  "Hutumia historia ya vipimo na hali ya hewa kupanga umwagiliaji kwa ufanisi zaidi.":
    "Uses past readings and the weather to schedule watering more efficiently.",
  "ESP32 DevKit": "ESP32 DevKit",
  "Kidhibiti kikuu na Wi-Fi": "Main controller and Wi-Fi",
  "Sensor ya unyevu wa udongo (capacitive)": "Soil moisture sensor (capacitive)",
  "Kupima maji kwenye udongo": "Measures water in the soil",
  "Sensor ya joto na unyevu DHT22": "DHT22 temperature and humidity sensor",
  "Hali ya hewa": "Weather",
  "Sensor ya mvua": "Rain sensor",
  "Kuahirisha umwagiliaji mvua ikinyesha": "Postpones watering when it rains",
  "Moduli ya relay (channel 1–4)": "Relay module (1–4 channel)",
  "Kuwasha valvu au pampu": "Switches the valve or pump",
  "Valvu ya solenoid ya 12V": "12V solenoid valve",
  "Kufungua na kufunga maji": "Opens and closes the water",
  "Paneli ya jua 10–20W + charge controller": "10–20W solar panel + charge controller",
  "Kuchaji betri mchana": "Charges the battery during the day",
  "Betri ya 12V (lithium au SLA)": "12V battery (lithium or SLA)",
  "Nishati usiku na siku za mawingu": "Power at night and on cloudy days",
  "Buck converter 12V→5V": "12V→5V buck converter",
  "Nguvu salama ya ESP32": "Safe power for the ESP32",
  "Moduli ya GSM SIM800L (si lazima)": "SIM800L GSM module (optional)",
  "SMS mahali pasipo na Wi-Fi": "SMS where there is no Wi-Fi",
  "Kisanduku kisichopitisha maji (IP65)": "Waterproof enclosure (IP65)",
  "Kulinda elektroniki": "Protects the electronics",
  "Mashamba ya mbogamboga na matunda": "Vegetable and fruit farms",
  "Vitalu vya miche (nurseries) na greenhouses": "Seedling nurseries and greenhouses",
  "Bustani za shule, hoteli na makazi": "School, hotel and home gardens",
  "Mashamba yasiyo na umeme wa gridi": "Farms without grid electricity",
  "Kusoma sensor za analog na digital kwa ESP32":
    "Reading analog and digital sensors with the ESP32",
  "Kudhibiti mizigo mikubwa kwa usalama kwa relay": "Switching large loads safely with a relay",
  "Kubuni mfumo wa nishati ya jua na betri": "Designing a solar and battery power system",
  "Kutuma data kwenye mtandao (IoT) na kuionyesha kwenye simu":
    "Sending data over the internet (IoT) and showing it on a phone",
  "Kuandika logic ya maamuzi kulingana na vipimo": "Writing decision logic based on readings",
  "Kulinda elektroniki dhidi ya maji na vumbi shambani":
    "Protecting electronics from water and dust in the field",
  "Unyevu wa udongo": "Soil moisture",
  "Sensor 2–4 shambani": "2–4 sensors in the field",
  DHT22: "DHT22",
  "Joto na unyevu wa hewa": "Air temperature and humidity",
  "Huahirisha umwagiliaji": "Postpones watering",
  ESP32: "ESP32",
  "Huchambua na kutabiri": "Analyses and predicts",
  Relay: "Relay",
  "Swichi ya umeme": "Electrical switch",
  "Valvu / Pampu": "Valve / Pump",
  "Hufungua maji": "Opens the water",
  "Paneli ya jua → charge controller → betri 12V → 5V kwa ESP32":
    "Solar panel → charge controller → 12V battery → 5V for the ESP32",
  "Wi-Fi au GSM → dashibodi ya simu na SMS": "Wi-Fi or GSM → phone dashboard and SMS",
  "Miradi yetu mikuu": "Our flagship projects",
  "Miradi tunayoijenga na wanafunzi.": "Projects we build with students.",
  "Miradi mingine": "More projects",
  "Ona mradi kamili": "See the full project",
  vifaa: "parts",
  "Mchoro wa mfumo": "System diagram",
  "Mradi haukupatikana": "Project not found",
  "Miradi yote": "All projects",
  "Agiza kifurushi cha vifaa": "Order the parts kit",
  "Jaribu kwenye simulation": "Try it in the simulation",
  "Kuhusu mradi": "About the project",
  Matumizi: "Uses",
  "Jinsi unavyofanya kazi": "How it works",
  "Sifa kuu": "Key features",
  "Picha za mradi": "Project photos",
  "Vifaa vinavyohitajika": "Parts you need",
  "Agiza vifaa vyote": "Order all parts",
  "Angalia stock": "Check stock",
  Utakachojifunza: "What you'll learn",
  "Jifunze kwenye Academy": "Learn in the Academy",
  "Mradi mwingine": "The other project",
  Mradi: "Project",
  "Picha ya mfano": "Example photo",
  "Mfumo wa umwagiliaji janja shambani: paneli ya jua juu ya nguzo, kidhibiti kisichotumia waya na valvu ya maji kwenye bomba":
    "Smart irrigation system in a field: a solar panel on a pole, a wireless controller and a water valve on the pipe",
  "Picha za Vifaa": "Item Pictures",
  "Picha za Vifaa — Admin — SwiftTech Tz": "Item Pictures — Admin — SwiftTech Tz",
  "Weka picha ya kila kifaa cha Equipment Sourcing ili mteja aone anachoagiza. Picha inaonekana kwenye Zote na Zilizopo stock, hata kama kifaa hakipo stock.":
    "Add a picture for each Equipment Sourcing item so customers see what they are ordering. The picture shows under All and In stock, even when the item is out of stock.",
  "Bidhaa na stock": "Products & stock",
  "Jedwali la picha za vifaa bado halijawekwa": "The item pictures table is not set up yet",
  "Picha yako": "Your photo",
  "Picha ya kawaida": "Default photo",
  "Haina picha": "No photo",
  "Ondoa picha hii?": "Remove this photo?",
  "Kifaa kitarudi kwenye picha ya kawaida.": "The item will go back to its default photo.",
  "Kifaa kitaonyeshwa bila picha hadi uweke nyingine.":
    "The item will show without a photo until you add another.",
  "Picha nzuri: kifaa peke yake, mandhari meupe, mraba au 4:3. Inapunguzwa ukubwa yenyewe kabla ya kupakiwa.":
    "Best photos: the item alone, on a white background, square or 4:3. It is resized automatically before upload.",
  "Picha imewekwa": "Photo set",
  "Imeshindwa kupakia picha.": "Could not upload the photo.",
  "Imeshindwa kuondoa picha.": "Could not remove the photo.",
  "Tumia picha ya JPG, PNG au WEBP.": "Use a JPG, PNG or WEBP image.",
  "Picha ni kubwa mno (kiwango cha juu MB 5).": "The image is too large (maximum 5 MB).",
  "Imeshindwa kusoma picha hii.": "Could not read this image.",
  "Picha hii haikubaliki.": "This image is not accepted.",
  "Android, iPhone na kompyuta": "Android, iPhone and computer",
  "Bonyeza kitufe cha Share (mraba wenye mshale juu) chini ya Safari.":
    "Tap the Share button (the square with an arrow pointing up) at the bottom of Safari.",
  "Bonyeza “Add”. Ikoni ya SwiftTech Tz itaonekana kwenye skrini yako.":
    "Tap “Add”. The SwiftTech Tz icon will appear on your screen.",
  "Browser hii haikuonyesha kitufe cha kusakinisha moja kwa moja. Fanya hivi:":
    "This browser didn't offer a direct install button. Do this:",
  "Chagua “Add to Home Screen” (Ongeza kwenye skrini ya mwanzo).": "Choose “Add to Home Screen”.",
  "Chagua “Install app” au “Add to Home screen”.": "Choose “Install app” or “Add to Home screen”.",
  "Fungua haraka, kama app ya kawaida": "Opens fast, like a normal app",
  "Fungua menyu ya browser (vitone vitatu ⋮ juu kulia).":
    "Open the browser menu (three dots ⋮ at the top right).",
  "Ifungue moja kwa moja kutoka skrini ya simu au kompyuta yako — bure, bila Play Store.":
    "Open it straight from your phone or computer screen — free, no Play Store needed.",
  "Inafunguka haraka": "Opens fast",
  "Kurasa ulizofungua hufanya kazi bila mtandao": "Pages you've opened work offline",
  "Kwenye iPhone na iPad, tumia Safari:": "On iPhone and iPad, use Safari:",
  "Mashirika haya yanashirikiana nasi kuwafikishia wanafunzi na wateja teknolojia, ujuzi na fursa.":
    "These organisations work with us to bring technology, skills and opportunities to students and customers.",
  "Pakua app ya SwiftTech Tz": "Get the SwiftTech Tz app",
  Sakinisha: "Install",
  "Sakinisha SwiftTech Tz": "Install SwiftTech Tz",
  "Sakinisha app": "Install app",
  "Sakinisha app kwenye kifaa hiki": "Install the app on this device",
  "SwiftTech Tz imesakinishwa kama app.": "SwiftTech Tz is installed as an app.",
  "Thibitisha. App itafunguka kama programu ya kawaida.":
    "Confirm. The app will open like a normal program.",
  "Tunajenga pamoja na washirika wanaoaminika.": "Building together with trusted partners.",
  "Ungependa kushirikiana nasi?": "Would you like to partner with us?",
  "Washirika Wetu": "Our Partners",
  "Weka SwiftTech Tz kwenye simu": "Put SwiftTech Tz on your phone",
};
