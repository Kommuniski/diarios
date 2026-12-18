// Each pair contains Spanish followed by English. Every point is a separate bullet.
// To use finished paragraphs, rename "points" to "prose" on the relevant entry.
const opening = [
 '¡Compañeros! ¿De qué nos valdría plantar nuestra bandera en cada cumbre de Utah si, a su sombra, un solo hombre de Wendover tuviera que vivir de rodillas?',
 'Comrades! What would it profit us to plant our flag on every peak in Utah if, in its shadow, a single man in Wendover still had to live on his knees?'
]
const entries = [
 {id:"tiempo",date:["Años después","Years later"],place:["Recuerdos de diciembre del 64","Memories of December ’64"],title:["El tiempo y la revolución","Time and Revolution"],kind:["Capítulo I","Chapter I"],
 points:[
 ["«Diez voluntarios me acompañaron». Así lo escribí en el parte del cráter. Años después habría escrito «Yo los llevé».","“Ten volunteers accompanied me.” That was how I put it in the report on the crater. Years later I would have written, “I took them down there.”"],
 ["El saludo que nos cruzamos con los federales en la Estación 9. Toda una columna de la USCPF había llegado a Wendover sin que nos enteráramos.","The wave we exchanged with the Feds at Station 9. A whole USCPF column had reached Wendover without our knowing it."],
 ["La orden sin firma, la promesa de las vacunas y la vuelta de Wrenwood. De aquel camino recordaba sobre todo los tramos de sombra donde DuPont podía descansar los pies.","The unsigned order, the promise of vaccines and the walk back from Wrenwood. What I remembered best were the patches of shade where DuPont could rest his feet."],
 ["En la asamblea se habló de llevar la revolución a toda Utah. Yo todavía tenía muy presente quién nos había ayudado a volver a casa.","At the Assembly there was talk of carrying the revolution across Utah. I still had a very clear memory of who had helped us get home."],
 ["Cuánto había cambiado Wendover desde la caída de la Legión. En qué había cambiado yo.","How Wendover had changed since the Legion fell. What had changed in me."],
 ["El partido de vanguardia de J.T. y los predicadores del libre mercado. Viejas respuestas para un pueblo que apenas empezaban a conocer.","J.T.’s vanguard party and the apostles of the free market. Old answers for a town they barely knew."],
 ["Heidegger, Ser y tiempo, §74. Lo que habíamos heredado y lo que todavía podíamos elegir.","Heidegger, Being and Time, §74. What we had inherited and what we could still choose."],
 ["El peligro de dejar la revolución a los historiadores por empeñarnos en repetir el día de la victoria.","The danger of leaving the revolution to the historians by insisting on reliving the day we won."]
 ],note:["Al margen","In the margin"],detail:["Mucho antes de contar a los hombres que volvían de patrulla, yo contaba cajones en el almacén de mi viejo.","Long before I counted men coming back from patrol, I counted crates in my father’s shop."]},
 {id:"origen",date:["Primeros años","Early years"],place:["De Lanús a Wendover","From Lanús to Wendover"],title:["El levantamiento","The Uprising"],kind:["Capítulo II","Chapter II"],
 points:[
 ["Lanús, 30 de octubre. El fútbol en casa y la razón de mi nombre.","Lanús, October 30. Football at home and the reason for my name."],
 ["El trabajo de mis viejos en Salt Lake City. La columna de refugiados que nos llevó a Wendover.","My parents’ work in Salt Lake City. The refugee column that brought us to Wendover."],
 ["Una infancia feliz. Las cuentas del negocio de papá y las tardes que pasé cargando cajones.","A happy childhood. Papá’s shop accounts and the afternoons I spent hauling crates."],
 ["Las primeras protestas contra la Legión de la Libertad. Llevar agua, pelear y volver a casa.","The first demonstrations against the Liberty Legion. Carrying water, fighting and coming home."]
 ],image:'patio.webp',cap:["Coaltown, diciembre de 2064. Después del levantamiento.","Coaltown, December 2064. After the uprising."]},
 {id:"estacion",date:["12 dic. 2064","12 Dec 2064"],place:["Estación 9","Station 9"],title:["El regreso de los federales","The return of the Feds"],kind:["Capítulo III","Chapter III"],
 points:[
 ["El regreso con los heridos. El saludo que nos cruzamos a la distancia.","On the way back with the wounded. The wave we exchanged at a distance."],
 ["La tormenta de polvo y la conversación con dos soldados de la USCPF en el depósito de libros.","The dust storm and the conversation with two USCPF privates at the book repository."],
 ["Lo que dijeron del estado de su columna. Lo poco que pudimos comprobar.","What they said about the state of their column. How little we could verify."],
 ["Cómo había llegado una columna hasta Wendover sin que lo supiéramos. Las noticias que todavía esperábamos de Salt Lake City.","How a column had reached Wendover without our knowledge. The news we were still waiting for from Salt Lake City."]
 ],note:["Información pendiente","Information outstanding"],detail:["Procedencia y efectivos de la columna. Situación de Salt Lake City.","Origin and strength of the column. Conditions in Salt Lake City."]},
 {id:"crater",date:["13 dic. 2064","13 Dec 2064"],place:["West Wendover","West Wendover"],title:["El peso de una firma","The weight of a signature"],kind:["Capítulo IV","Chapter IV"],
 points:[
 ["La orden sin firma ni número. La posibilidad de recuperar vacunas y mi decisión de reunir a la patrulla.","The unsigned, unnumbered requisition. The possibility of recovering vaccines and my decision to assemble the patrol."],
 ["Unas treinta personas en la marcha. Los diez voluntarios que bajaron conmigo al cráter de Sable.","Around thirty on the march. The ten volunteers who descended into the Sable crater with me."],
 ["El límite de los dosímetros, el ataque y la retirada. Un muerto y al menos seis heridos graves, sin contar los casos de irradiación.","The limits of the dosimeters, the attack and our withdrawal. One dead and at least six seriously injured, before we counted the cases of radiation sickness."],
 ["La ayuda de los Wrens. La enfermería de Wrenwood y el precio que aceptó pagar DuPont por nuestra vuelta.","The help we received from the Wrens. The infirmary at Wrenwood and the price DuPont agreed to pay for our return."]
 ],note:["Del informe del 14 de diciembre · FW-CR-01","From the December 14 report · FW-CR-01"],detail:["«Diez voluntarios me acompañaron».","“Ten volunteers accompanied me.”"]},
 {id:"asamblea",date:["15 dic. 2064","15 Dec 2064"],place:["Coaltown","Coaltown"],title:["La primera asamblea cívica","The first Civic Assembly"],kind:["Capítulo V","Chapter V"],
 points:[
 ["La convocatoria de Muñoz. Las interrupciones y los insultos a los jefes desde los bancos.","Muñoz’s call to assemble. Interruptions and insults directed at the Chiefs from the benches."],
 ["La fuerza que todavía tenía la palabra revolución. El riesgo de que el próximo señalado fuese un inocente.","The hold the word revolution still had over us. The risk that the next man singled out would be innocent."],
 ["Dos respuestas distintas en la puerta de Coaltown a una misma pregunta sobre los Wrens.","Two different answers at Coaltown’s gate to the same question about the Wrens."],
 ["Qué ejemplo podíamos ofrecer a los demás pueblos de Utah. Lo que nos quedaba por hacer en casa.","What example we could offer the other towns of Utah. The work we still had to do at home."]
 ],note:["En el uso de la palabra","From the floor"],detail:["Montgomery Muñoz, Meria Browning, Natalie Harker.","Montgomery Muñoz, Meria Browning, Natalie Harker."]}
]
const relations = [
 {name:'Montgomery Muñoz',role:['Pionero','Pioneer'],points:[['Su promesa de que todos tendrían la palabra.','His promise that everyone would have the floor.'],['El mérito de haberla cumplido después de oír a los primeros.','The credit he deserved for keeping it after hearing the first few speakers.']]},
 {name:'Natalie Harker',role:['Pionera','Pioneer'],points:[['Lo que dijo sobre la libertad de expresión y sus consecuencias.','What she said about free speech and its consequences.'],['Mis propias palabras de esa noche, que me vinieron a la memoria mientras la escuchaba.','My own words that evening, which came back to me as I listened to her.']]},
 {name:'Meria Rossi Browning',role:['Radioperadora','Radio operator'],image:'meria.png',points:[['La facilidad con que se hizo oír en el salón. Antes la habría aplaudido.','How easily she made herself heard in that hall. I once would have applauded her.'],['La pregunta que me guardé. ¿Qué haríamos en el primer pueblo que nos pidiera que nos fuéramos?','The question I kept to myself. What would we do in the first town that asked us to leave?']]},
 {name:'Dorian “J.T.” Blassje',role:['Miliciano','Militiaman'],points:[['Su buen trato y lo fácil que me resultaba darle la razón cuando pedía más tiempo.','His easy manner and how readily I agreed with him when he asked for more time.'],['Su partido de vanguardia. ¿Cómo nos las habíamos arreglado para hacer la revolución sin él?','His vanguard party. How had we managed to have a revolution without it?']]},
 {name:'DuPont',role:['Inspector','Inspector'],points:[['Su llegada a Wrenwood y la audiencia que consiguió con los Wrens.','His arrival in Wrenwood and the hearing he secured with the Wrens.'],['El camino que aceptó hacer descalzo por nosotros. Los tramos donde había sombra.','The road he agreed to walk barefoot for us. The stretches where there was shade.']]}
]
const books = [
 {image:'lynch.webp',title:['San Martín','San Martín'],by:'John Lynch',points:[['El cruce de los Andes. Cómo abasteció Mendoza al ejército.','The crossing of the Andes. How Mendoza supplied the army.']]},
 {image:'tuci.jpg',title:['Historia de la guerra del Peloponeso','History of the Peloponnesian War'],by:['Tucídides','Thucydides'],points:[['Libro III. Corcira y el sentido que adquirieron las palabras durante la lucha entre facciones.','Book III. Corcyra and the meanings words acquired during the struggle between factions.']]},
 {image:'walsh.webp',title:['Operación Masacre','Operation Massacre'],by:'Rodolfo Walsh',points:[['La distancia entre lo que sabía cada testigo y lo que podía probar.','The distance between what each witness knew and what he could prove.']]},
 {image:'martin.png',title:['Ser y tiempo','Being and Time'],by:'Martin Heidegger',points:[['§74. Qué significaba para mí retomar una posibilidad del pasado.','§74. What taking up a possibility from the past meant to me.']]}
]
const songs = [
  {
    "name": "Cambalache",
    "by": "Rubén Juárez",
    "image": "juarez.webp",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/f8/7b/e9/f87be9da-e19c-ac95-c17e-960681a2867a/mzaf_14896092832989922310.plus.aac.ep.m4a",
    "url": "https://music.apple.com/us/song/1707133601"
  },
  {
    "name": "Maradona",
    "by": "Andrés Calamaro",
    "image": "cala.jpg",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/c2/00/40c200a9-5039-4faf-d1ca-37fba7269757/mzaf_4227888581426460604.plus.aac.p.m4a",
    "url": "https://music.apple.com/us/song/101051242"
  },
  {
    "name": "Duro con él",
    "by": "Carlos Puebla",
    "image": "puebla.jpg",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/70/6a/f6/706af65c-8e87-68a1-dff9-bc83cacc3660/mzaf_15036844678859024661.plus.aac.p.m4a",
    "url": "https://music.apple.com/us/song/643625259"
  }
]
