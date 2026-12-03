// hora: formato de 24 horas (Bogotá). carta: un texto por párrafo.
const PERSONAS = [
  {
    "nombre": "valeria",
    "hora": 10,
    "posicion": "50% 40%",
    "foto": "fotos/valeria-portada.jpg",
    "carta": [
      "Titi, no tengo palabras para explicar y agradecer todo lo que has hecho por mí por ser esa gran hermana mayor por ser esa mamá por ser incluso esa mejor amiga cuando cuando ninguna de mis amigas era leal a ti hoy en tu día especial, te agradezco por ser ese gran soporte emocional, por ser esa gran hermana por ser esa gran niña y por ser mi ejemplo a seguir a veces me pregunto la vida es rara, aunque no seamos hermanas de la misma mamá, yo te quiero como si lo fuéramos como si nuestra sangre fuera del mismo círculo familiar, aunque no lo creas, eres de esas personas importantes para mí aunque no lo demuestre, aunque no te lo diga eres la otra mitad de mi naranja contigo, comparto risas, momentos incluso mi nacimiento, aunque no lo creas, eres esa persona que yo siempre digo la vida es grande por hacerme cruzar con ella, eres esa persona que siempre está cuando uno lo necesita eres ese amor que nunca me faltó puede llegar me falta el amor de papá amor de mamá incluso amor de abuela,aunque no lo creas, eres esa persona que aunque sabiendo mis cagadas mis momentos, mis palabras nunca me dejas sola a ti te identifico como la palabra leal tú eres el significado de la palabra jung hay tantos momentos que quiero agradecerte, pero simplemente no encuentro palabras para decirlo, hago mi mejor esfuerzo mi mejor intento por ser mejor hermana cada día y por demostrártelo importante que eres para mí eres el jungkook de mi jin ,el louis de mi harry, hay tantos ships que podría compartir contigo, que simplemente se iría todos los años de mi vida, contándolos, te agradezco por ser esa hermana por ser ese amor infaltable por ser esa persona que me ayuda en todo por ser esa persona que siempre me acompañe, aunque no quiera gracias por ser mi todo por ser esa mamá suplente, cuando mamá nunca pudo estar🤍."
    ],
    "razones": [
      "Porque siempre estás para mí",
      "Titi es es mi pilar emocional",
      "Porque le robó su gusto musical aveces 😁😁",
      "Mi chiquitina,la amo",
      "Eres mi es mi todo"
    ],
    "fotos": [
      "fotos/valeria-1.jpg",
      "fotos/valeria-2.jpg",
      "fotos/valeria-3.jpg",
      "fotos/valeria-4.jpg",
      "fotos/valeria-5.jpg",
      "fotos/valeria-6.jpg",
      "fotos/valeria-7.jpg",
      "fotos/valeria-8.jpg",
      "fotos/valeria-9.jpg"
    ]
  },
  {
    "nombre": "hellen",
    "hora": 13,
    "posicion": "50% 50%",
    "foto": "fotos/hellen-portada.jpg",
    "carta": [
      "Morcilla, hoy se cumple un año más de tu vida, un año lleno de amor, aprendizajes y experiencias maravillosas. Me alegra profundamente verte crecer y, sobre todo, me siento inmensamente orgullosa de la persona en la que te estás convirtiendo. Una persona llena de virtudes, amor, bondad y abundancia. De verdad, son tantas las cosas hermosas que habitan en tu alma y en tu corazón que todo lo que haces termina desbordando esa misma belleza que llevas dentro. Así eres tú, mi morcilla: una persona maravillosa.",
      "Me hace muy feliz saber que hoy comienza un año más en el que podré seguir disfrutando de tu compañía, de tu amor, de tus consejos, de tu apoyo y de esa mano que sé que siempre estará ahí para mí. Como cuando éramos niñas y nos escuchábamos en el colegio, cuando buscábamos en la otra un espacio para desahogarnos, compartir nuestras alegrías y tristezas y, si era necesario, prestarnos el hombro para llorar. Qué bonito es pensar en todo lo que hemos vivido y saber que, a pesar del tiempo y de las etapas que hemos atravesado, seguimos teniendo ese vínculo tan especial.",
      "Espero de todo corazón poder seguir contando con tu presencia en mi vida durante muchísimos años más. Y quiero que tengas la certeza de que, así como tú has estado para mí, yo siempre estaré para ti. Si sabes contar, cuenta conmigo, para lo que sea y cuando sea, porque, como desde el principio, you will always be my ride or die. Mi partner, mi mor, mi morcilla, mi mejor amiga y, sin duda, mi hermana del alma.",
      "Valentina, yo a ti te amo y siempre voy a desear que la vida te regale solamente cosas bonitas. Deseo verte crecer, cumplir tus sueños, alcanzar tus metas, ganar, conocer y experimentar siempre lo mejor. Que nunca te falten motivos para sonreír, personas que te quieran bonito y oportunidades para convertirte en todo aquello que sueñas ser. Quiero que sepas que siempre tendrás en mí un apoyo, alguien que te escuche, te acompañe y celebre cada uno de tus logros como si fueran propios.",
      "También deseo que estés siempre protegida, que Dios y los angelitos guíen tus pasos, cuiden tu camino y te colmen de salud, amor, tranquilidad y muchísimas bendiciones.",
      "Feliz cumpleaños, mi morcilla del corazón. Que nunca pierdas esa esencia tan tuya, esa alegría, esa energía y esa luz que te hacen ser una persona tan especial. Ojalá la vida nos permita seguir compartiendo muchísimos cumpleaños, recuerdos, aventuras y momentos juntas.",
      "Te amo para siempre, mi mor. ❤️"
    ],
    "razones": [
      "te quiero porque eres mi familia elegida, y mi apoyo.",
      "te quiero porque me enseñaste que el amor es de diferentes maneras y que no importa que siempre seremos Valentina y Helen contra el mundo",
      "te quiero porque eres mi persona vitamina y contigo he vivido miles de momentos geniales y si pudiera volvería a vivirlos mil y un veces",
      "te quiero por el corazón tan lindo que tienes y valoro profundamente tu amistad",
      "te quiero morcilla porque eres una mujer  impresionante, realmente las razones quedan cortas siempre tendrás un lugar en mi corazón y te amaré"
    ],
    "fotos": [
      "fotos/hellen-1.jpg",
      "fotos/hellen-2.jpg",
      "fotos/hellen-3.jpg",
      "fotos/hellen-4.jpg",
      "fotos/hellen-5.jpg",
      "fotos/hellen-6.jpg",
      "fotos/hellen-7.jpg"
    ]
  },
  {
    "nombre": "camilo",
    "hora": 16,
    "posicion": "50% 40%",
    "foto": "fotos/camilo-portada.jpg",
    "carta": [
      "Holi val, cómo estás? Espero que la hayas pasado muy bien en tu cumple y que la gente que más quieras haya estado hoy contigo. Hoy es un día muy especial e importante, tú te preguntarás por qué? Y eso es porque hoy viniste al mundo a iluminar la vida de mucha gente y a sorprenderlos con tu personalidad, tu inteligencia, tu perseverancia, tu resiliencia tu actitud.",
      "Y yo soy uno de los afortunados de poder ver todo eso, tú has cambiado mi vida desde el momento en que llegaste ese día a la casa de Valentina y jugamos a sabelotodo entre los cuatro, ese día yo no sabía que iba a conocer a una de las personas más importantes que hay ahora en mi vida, estoy completamente agradecido de todo lo que me has dado y de todo lo que has hecho por mi, estoy agradecido contigo por dejarme estar en tu vida y por abrirme las puertas de tu vida y dejarme ser parte de ella, simplemente estoy agradecido de que seas mi mejor amiga y una hermana para mí. Por favor nunca dejes de sorprenderme, ni de triunfar y mucho menos de cumplir tus sueños, ya que si lo haces me estarías quitando una de las principales cosas que quiero ver y de las que quiero ser parte.",
      "Es un gran orgullo para mí poder decir que eres parte de mi vida, que te conozco y que seas mi mejor amiga es lo mejor que me ha pasado.",
      "Tqm 3 millones mi niña consentida",
      "Milo"
    ],
    "razones": [
      "Siempre me escuchas y me aconsejas",
      "siempre me tratas bien desde el momento en que nos conocimos",
      "Te confío mi vida",
      "siempre que te necesito estas ahí para mi",
      "estoy orgulloso de ti y quiero ver cómo te superas y cumples tus sueños cada día"
    ],
    "fotos": [
      "fotos/camilo-1.jpg",
      "fotos/camilo-2.jpg",
      "fotos/camilo-3.jpg",
      "fotos/camilo-4.jpg",
      "fotos/camilo-5.jpg"
    ]
  },
  {
    "nombre": "cristian",
    "hora": 19,
    "posicion": "45% 40%",
    "foto": "fotos/cristian-portada.jpg",
    "carta": [
      "Mi querida Val, ¿cómo has pasado tu día? ¿Estás feliz en este momento? Jajaja, espero que sí. Desde el momento en que pensé en esta idea me imaginé tu emoción: cómo en cada momento sentirías alegría al ver cada carta y cómo en cada palabra te sentirías la mujer más amada del mundo.",
      "Hoy te quiero dedicar unas palabras que quiero que te queden para el resto de tu vida… Te quiero, mi Val, te quiero con mi alma. Eres la persona que Dios me ha dado para dar alegría a mis días, consejo a mi vida y los regaños necesarios. Eres el regalo más hermoso que la vida me ha dado y siempre le agradeceré por eso.",
      "Sé que te parece repetitivo, pero poder decirte hermana es uno de mis mayores privilegios. Quiero que siga así por mucho tiempo más, hasta que el tiempo nos lo permita.",
      "No sé cuánto tenga el destino para nosotros, ni sé si nos permitirá vernos en nuestro mejor momento, pero si por alguna razón la vida nos separa, quiero que sepas que siempre tendrás un admirador, un apoyo y un fan de tus logros.",
      "Nunca pienses que alguna vez preferiría a alguien por encima de ti, que te odio o que eres la amiga fea. Piensa en que:\neres mi amiga,\nmi hermana,\nmi compañera\ny una razón para mejorar día a día.",
      "Por último, quiero decirte que espero que tus 22 superen a tus 21: que visites más países, más lugares, que tengas más amigos y todo lo bueno que te pasó, pero muchísimo más. Y que pueda seguir acompañándote en todos esos logros, porque, al fin y al cabo, I will follow you to the end of the world.",
      "Con amor,\nC."
    ],
    "razones": [
      "Eres la luz de mis caminos",
      "No importa la hora, siempre estás para mí",
      "Eres la persona más noble que conozco",
      "Tienes el corazón más lindo del mundo",
      "Tus palabras son sabiduría pura",
      "Que seas parte de mi familia y yo de la tuya"
    ],
    "fotos": [
      "fotos/cristian-1.jpg",
      "fotos/cristian-2.jpg",
      "fotos/cristian-3.jpg",
      "fotos/cristian-4.jpg",
      "fotos/cristian-5.jpg",
      "fotos/cristian-6.jpg"
    ]
  },
  {
    "nombre": "abby",
    "hora": 22,
    "posicion": "50% 50%",
    "foto": "fotos/abby-portada.jpg",
    "carta": [
      "Hola mamor",
      "Espero que la hayas pasado súper en este día tan especial para todos, que hayas disfrutado los regalos que te hicimos, se que te iban a encantar",
      "Mi vida, estoy escribiendo esto mientras escucho la playlist que te hice y aún no te la muestro :p así que perdón si me pongo maricona",
      "Estos días me he sentido muy maricona, te lo dije, bueno, te digo todo siempre, y es que eso eres para mí, todo",
      "Amor, nuestras vidas cambiaron super rápido, pero tampoco diría que de la noche, ya que hemos tenido un largo camino para llegar a donde estamos, y sentir lo que sentimos, sé que es muy nuevo para las dos pero no me arrepiento para nada",
      "Eres mi rayo de sol cuando me muero de frio, eres mi paz cuando soy la persona más estresada del planeta, eres mi amor cuando siento que odio a todo el mundo, eres mi canción feliz cuando estoy triste",
      "Te quiero confesar que después del concierto de bts, me invadió una sensación de ¿y ahora qué?, de verdad sentía que todo lo que hacía era con el propósito de estar ahí y lo logré, ese sentimiento de estar perdida sin propósito me acompaño un día entero, y volví a tener un propósito cuando nos separamos en aduana, cuando apenas dejé de verte ya te extrañaba y lloraba porque quería quedarme ahí contigo",
      "Ahora créeme que todo lo que hago, todo lo que trabajo, y cualquier cosa en la que pienso en futuro, es en ti, mi propósito eres tú y mi vida contigo, viajando y haciendo las cosas que nos gustan juntas, compartiendo todo, hasta los malos ratos",
      "Fue muy difícil para mi aceptar lo que sentía por ti, más que nada porque estaba llena de miedo, y no miedo a sentir lo que estaba sintiendo, simplemente a perderte, es un miedo constante que probablemente nunca se vaya, porque de verdad no se que seria de mi sin ti, eres mi otra mitad, no te quiero perder nunca amor, me voy a morir te lo juro, es amenaza",
      "Aún recuerdo la vez que me preguntaste que si sentía que ya había conocido a mi alma gemela y yo te dije de una “ay si amor, tú” y tu con tu voz de niña chiquita me dijiste “amor en serio, porque yo también te iba a decir que tú” y amor es que son muchas cosas raras las que nos pasan que me hace pensar que de verdad mi alma gemela eres tú",
      "Eres el amor más genuino que he sentido en mi vida, porque no empezó como un amor romántico, simplemente era un “no se nada, solo se que la amo y ya” era lo que le decía a todos cuando me preguntaban por cómo me sentía por ti, sigue siendo así, pero ahora si eres mi amor y veo toda mi vida contigo, sino es contigo me voy a matar y te voy a mandar video y voy a dejar por escrito que fue tu culpa",
      "Mi cielo, no se como vaya a ser el futuro, pero espero que sea juntas, en cualquier momento y para siempre, mi momento de afirmación fue cuando dormí contigo, que extraño tanto eso y no veo la hora de volver a hacerlo, podría pasar toda la vida solo durmiendo contigo porque ha sido cuando mas paz he sentido en mi vida, quiero estar en paz contigo toda la vida, no me había pasado con nadie, básicamente odio que me tocan y me tuve que encular a la que le encanta el contacto físico",
      "Quiero decir tantas cosas, pero no se decirlas, solo se que me explota el corazón de amor, me duermo y me levanto pensando en ti, te amo con todo mi corazón, toda mi alma, toda mi cabeza, haría literalmente cualquier cosa por ti, espero lo sepas, siempre siempre me vas a tener, de cualquier manera, no lo veo de otra forma",
      "Literalmente te seguiría a cualquier lugar, solo tienes que decirmelo",
      "Bueno creo que aquí termino, no se si son antes o después las 22 cosas que amo de ti osh (osh pq por supuesto que son más de 22)",
      "Te amo mi amor preciosa, soy tan feliz de que existas, soy tan feliz de que seas feliz, soy tan feliz de que cumplas todos tus sueños, soy tan feliz de que la vida nos haya juntado, soy tan feliz de que me ames, te juro que eres muy amada, mas amada por mi que por nadie, como que entre todos te aman el 50% y yo te amo el otro 50% yo solita oíste",
      "Te amo te amo te amo por siempre, mi corazón, mi vida, mi persona favorita, mi 11:11",
      "Espero que Cristian no lea esto, sapo hpta si lees esto, ok",
      "Te amo, bye mi amor, sino lloras terminamos ok",
      "Seguramente no lloras",
      "Te amo eternamente,",
      "Sinceramente tuya",
      "Abby"
    ],
    "razones": [
      "Cuando te despierto sin querer y tratas de tratarme con todo el amor del mundo aunque se que te mueres por mandarme a la mrd",
      "Cuando estas haciendo una cosa y te distraes con otra y luego con otra más",
      "Como respiras cuando duermes",
      "Lo pegajosa que eres al dormir",
      "Tus ojitos de hámster",
      "Que me ames"
    ],
    "fotos": [
      "fotos/abby-1.jpg",
      "fotos/abby-2.jpg",
      "fotos/abby-3.jpg",
      "fotos/abby-4.jpg",
      "fotos/abby-5.jpg",
      "fotos/abby-6.jpg"
    ]
  }
];
