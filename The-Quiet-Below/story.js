window.STORY = {
  items: {
    key: { name: "Brass key", description: "A heavy brass key, cold enough to sting. The tag reads BASEMENT." },
    photograph: { name: "Water-damaged photograph", description: "You and your younger sister Mara, on the beach. Someone has scratched out the figure standing behind you." },
    fuse: { name: "Ceramic fuse", description: "A new fuse, wrapped in a strip of blue cloth." },
    tape: { name: "Cassette tape", description: "The label says: 'MARA — LAST NIGHT'. A hiss of static lives beneath the plastic." },
    bell: { name: "Small brass bell", description: "A little handbell with a cracked handle. Its sound seems to go on after it stops ringing." }
  },
  rooms: {
    porch: { chapter:"CHAPTER 01", name:"THE FRONT DOOR", text:"Rain beads on the paint of Bellwether House. You have not been here since your sister vanished. The front door hangs open by a few inches. From somewhere inside, a telephone rings once.\n\nOn the step: a water-damaged photograph. The hallway beyond is almost entirely dark.", objects:["photograph"], choices:[{label:"Pick up the photograph and go inside",to:"hall",give:"photograph"},{label:"Leave the photograph. Enter the house",to:"hall"}] },
    hall: { chapter:"CHAPTER 01", name:"THE HALL", text:"The door shuts behind you with a soft, final click. Dust and salt water. A staircase climbs to the bedrooms; a narrow door leads down to the basement. The telephone sits on a side table, its cord cut.\n\nA floorboard creaks upstairs. No one is there when you look.", objects:["telephone","staircase","basement door","front door"], choices:[{label:"Search the table beside the telephone",action:"searchTable"},{label:"Go upstairs",to:"landing",nerve:-8},{label:"Try the basement door",action:"tryBasement"}] },
    landing: { chapter:"CHAPTER 02", name:"THE LANDING", text:"The upstairs air is warm and damp. Your old bedroom stands open. In the bathroom, water runs though the taps have been removed. A cupboard door knocks gently from the inside.", objects:["bedroom","bathroom","cupboard"], choices:[{label:"Search your old bedroom",action:"searchBedroom"},{label:"Open the cupboard",action:"openCupboard"},{label:"Go back to the hall",to:"hall"}] },
    basement: { chapter:"CHAPTER 03", name:"THE BASEMENT", text:"The stairs descend below the waterline. Your flashlight finds a fuse box, a reel-to-reel player, and a black pool that covers the far half of the floor. Something moves under the surface, keeping pace with your light.", objects:["fuse box","tape player","black pool","bell"], choices:[{label:"Inspect the fuse box",action:"inspectFuse"},{label:"Play the cassette",action:"playTape"},{label:"Ring the brass bell",action:"ringBell"},{label:"Go back upstairs",to:"hall",nerve:-5}] }
  }
};
