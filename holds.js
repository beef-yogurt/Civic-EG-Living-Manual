// What each fastener holds. "seat" is the part its head or nut presses against. "frees" is what can come off once every one of them is out.
// tests/bolts.py checks every bolt on the car against this list, and tree rules in graph.js come from it.
const HOLDS = {}; `mainbolt|block|crank mainbearing
panbolt|oilpan|oilpan
drainplug|drainwasher oilpan|drainwasher
headbolt|head|head
cambolt|rocker cam|cam rocker lma
plugcoverbolt|plugcover|plugcover
covernut|coverwasher valvecover|coverwasher valvecover
camgearbolt|camgear|camgear
tensionerbolt|tensioner|tensioner
waterpumpbolt|waterpump|waterpump
coverbolt|uppercover lowercover|uppercover lowercover
crankbolt|crankpulley|crankpulley
acidlernut|acidler|acidler
distbolt|distributor|distributor
intakenut|intake|intake
tbbolt|throttle|throttle
flybolt|flywheel|flywheel
bellbolt|trans|trans
altbolt|alternator altbracket|alternator
starterbolt|starter trans|starter
axlenut|hub axle|axle
lugnut|wheel|wheel
rotorscrew|rotor|rotor
caliperbolt|caliper slidepin|caliper
bracketbolt|padbracket knuckle|padbracket
locknut|tophat shock|tophat
bleeder|caliper wheelcyl|
banjo|banjowasher brakehose|brakehose banjowasher
mountnut|apron rearwheelhouse strutbar|coilover shock tophat strutbar
lcabolt|lca lcabush trailing rearbar toearm subframe rearrail|lca lcabush rearbar toearm
forkbolt|fork lca|fork
ucanut|apron|uca
steeringnut|steering|steering
subframebolt|subframe|subframe
lipscrew|lip fbumper|lip
lipnut|lip fbumper|lipscrew
platelightscrew|platelight|platelight
spacernut|wheelspacer|wheelspacer
pedalnut|pedalbracket firewall|pedalbracket
columnnut|columnbracket|columnbracket
airbagbolt|airbag steering|airbag
dashbolt|dash|dash
heaternut|heaterbox evapbox blowerbox firewall|heaterbox evapbox blowerbox
platescrew|rbumper fbumper tailgate platelight|
exhbolt|exhspring exhflange|exhflange exhspring donut
headlightbolt|headlightbracket headlight|headlight
detentbolt|detentwasher trans|detentwasher detentspring
regbolt|regulator inhandle door|regulator
latchscrew|doorlatch door|doorlatch
cardscrew|doorcard inhandle handletrim|doorcard handletrim
speakerscrew|speaker|speaker
sidemountnut|sidemount|sidemount
transmountbolt|transmount|transmount
rearmountbolt|rearmount|rearmount
seatbolt|seatrail|seatrail seat
exnut|exmanifold|exmanifold
casebolt|trans|inputshaft countershaft synchro shiftfork gearbearing diff diffbearing
wsscrew|wsmold|wsmold
skirtclip|sideskirt|sideskirt
linerclip|fenderliner|fenderliner
cowlclip|cowltop|cowltop
visorclip|visor|visor
hoseclamp||
plug|head|`.split('\n').forEach(r => { const [id, a, b] = r.split('|'), L = s => s ? s.split(' ') : []; HOLDS[id] = { seat: L(a), frees: L(b) }; });
if (typeof module !== 'undefined') module.exports = HOLDS;
