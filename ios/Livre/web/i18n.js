/* Livre — idiomas (português padrão, inglês e espanhol) e aparência (sistema, claro, escuro).
   O app é escrito em português. Quando outro idioma está escolhido, este arquivo traduz a tela
   na hora (textos, placeholders, títulos, confirmações e avisos), sem mudar os dados salvos. */
(function () {
  const LS_LANG = 'livre.lang', LS_THEME = 'livre.theme';
  const lang = ['pt', 'en', 'es'].includes(localStorage.getItem(LS_LANG)) ? localStorage.getItem(LS_LANG) : 'pt';
  const theme = ['system', 'light', 'dark'].includes(localStorage.getItem(LS_THEME)) ? localStorage.getItem(LS_THEME) : 'dark';
  window.LIVRE_LANG = lang;
  window.LIVRE_THEME = theme;
  window.LIVRE_LOCALE = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' }[lang];
  window.LIVRE_CURRENCY = { pt: 'BRL', en: 'USD', es: 'EUR' }[lang];
  window.LIVRE_AI_LANG = { pt: 'português do Brasil', en: 'inglês (English)', es: 'espanhol (español)' }[lang];
  document.documentElement.lang = window.LIVRE_LOCALE;
  document.documentElement.dataset.theme = theme;

  function postTheme() {
    try { window.webkit.messageHandlers.theme.postMessage(theme); } catch (e) {}
  }
  postTheme();
  window.setLang = l => { localStorage.setItem(LS_LANG, l); location.reload(); };
  window.setTheme = t => { localStorage.setItem(LS_THEME, t); location.reload(); };

  /* ---------- Dicionário: [português, inglês, espanhol] ---------- */
  const E = [
    // Navegação e geral
    [`Início`, `Home`, `Inicio`], [`Sonhos`, `Dreams`, `Sueños`], [`SOS`, `SOS`, `SOS`], [`Afirmações`, `Affirmations`, `Afirmaciones`],
    [`Diário`, `Journal`, `Diario`], [`Progresso`, `Progress`, `Progreso`], [`Técnicas`, `Techniques`, `Técnicas`],
    [`Editar`, `Edit`, `Editar`], [`Adicionar`, `Add`, `Añadir`], [`Salvar`, `Save`, `Guardar`], [`Cancelar`, `Cancel`, `Cancelar`],
    [`Fechar`, `Close`, `Cerrar`], [`Pronto`, `Done`, `Listo`], [`Remover`, `Remove`, `Quitar`], [`Nome`, `Name`, `Nombre`],
    [`Ícone`, `Icon`, `Icono`], [`Passos`, `Steps`, `Pasos`], [`Novo passo`, `New step`, `Nuevo paso`], [`hoje`, `today`, `hoy`],
    [`Voltar`, `Back`, `Volver`], [`Nova conversa`, `New chat`, `Nueva conversación`], [`Ajustes`, `Settings`, `Ajustes`],
    [`ou`, `or`, `o`], [`Off`, `Off`, `No`],

    // Início
    [`Comece sua jornada`, `Start your journey`, `Empieza tu camino`],
    [`Escolha o que você quer deixar para trás. O contador começa agora (ou na data que você parou).`, `Choose what you want to leave behind. The counter starts now (or on the date you stopped).`, `Elige lo que quieres dejar atrás. El contador empieza ahora (o en la fecha en que lo dejaste).`],
    [`＋ Adicionar vício`, `＋ Add a habit to quit`, `＋ Añadir un vicio`],
    [`dias`, `days`, `días`], [`dia`, `day`, `día`], [`horas`, `hours`, `horas`], [`min`, `min`, `min`], [`seg`, `sec`, `seg`],
    [`Compromisso de hoje feito`, `Today's pledge is done`, `Compromiso de hoy hecho`],
    [`Compromisso do dia`, `Daily pledge`, `Compromiso del día`],
    [`Só por hoje, você escolheu ficar livre. Orgulho!`, `Just for today, you chose to stay free. So proud!`, `Solo por hoy, elegiste seguir libre. ¡Qué orgullo!`],
    [`Toque para se comprometer: “Só hoje, eu não vou ceder.”`, `Tap to commit: “Just for today, I won't give in.”`, `Toca para comprometerte: “Solo por hoy, no voy a ceder.”`],
    [`💰 economizado`, `💰 saved`, `💰 ahorrado`], [`⏳ tempo recuperado`, `⏳ time regained`, `⏳ tiempo recuperado`],
    [`🏆 maior sequência`, `🏆 best streak`, `🏆 mejor racha`], [`🌊 fissuras vencidas`, `🌊 cravings beaten`, `🌊 antojos vencidos`],
    [`🌊 Registrar fissura`, `🌊 Log a craving`, `🌊 Registrar antojo`], [`↺ Tive uma recaída`, `↺ I relapsed`, `↺ Tuve una recaída`],
    [`🆘 Estou com vontade agora`, `🆘 I'm having a craving now`, `🆘 Tengo ganas ahora`],
    [`Conquistas`, `Milestones`, `Logros`], [`Meus porquês`, `My reasons`, `Mis porqués`],
    [`Os motivos que te fazem querer parar. Leia sempre que bater a vontade.`, `The reasons you want to quit. Read them whenever a craving hits.`, `Los motivos por los que quieres dejarlo. Léelos cada vez que lleguen las ganas.`],
    [`Ex.: Quero ter saúde para brincar com meus filhos`, `E.g.: I want to be healthy enough to play with my kids`, `Ej.: Quiero tener salud para jugar con mis hijos`],
    [`Você conquistou todos os marcos. Lenda! 🌟`, `You've reached every milestone. Legend! 🌟`, `Lograste todos los hitos. ¡Leyenda! 🌟`],
    [`defina ✏️`, `set ✏️`, `define ✏️`],
    [`📝 MINI DIÁRIO DE HOJE`, `📝 TODAY'S MINI JOURNAL`, `📝 MINI DIARIO DE HOY`],
    [`Salvo no seu diário ✓`, `Saved to your journal ✓`, `Guardado en tu diario ✓`], [`ver diário`, `see journal`, `ver diario`],
    [`Escreva uma linha...`, `Write one line...`, `Escribe una línea...`], [`Escreva algo`, `Write something`, `Escribe algo`],
    [`Anotado no diário 📝`, `Saved to your journal 📝`, `Anotado en el diario 📝`],
    [`Compromisso feito. Só por hoje 💚`, `Pledge made. Just for today 💚`, `Compromiso hecho. Solo por hoy 💚`],
    [`Monte o seu mapa dos sonhos`, `Build your dream map`, `Arma tu mapa de sueños`],
    [`Fotos das pessoas e dos sonhos pelos quais você vai vencer.`, `Photos of the people and dreams you're winning for.`, `Fotos de las personas y los sueños por los que vas a vencer.`],
    [`🌠 LEMBRE POR QUE VOCÊ COMEÇOU`, `🌠 REMEMBER WHY YOU STARTED`, `🌠 RECUERDA POR QUÉ EMPEZASTE`],
    [`Um dos seus sonhos`, `One of your dreams`, `Uno de tus sueños`], [`Você vence por essa pessoa`, `You win for this person`, `Vences por esta persona`],

    // Marcos
    [`1 dia`, `1 day`, `1 día`], [`3 dias`, `3 days`, `3 días`], [`1 semana`, `1 week`, `1 semana`], [`2 semanas`, `2 weeks`, `2 semanas`],
    [`1 mês`, `1 month`, `1 mes`], [`2 meses`, `2 months`, `2 meses`], [`3 meses`, `3 months`, `3 meses`], [`6 meses`, `6 months`, `6 meses`],
    [`1 ano`, `1 year`, `1 año`], [`2 anos`, `2 years`, `2 años`], [`5 anos`, `5 years`, `5 años`],

    // Modelos, gatilhos, humor
    [`Cigarro`, `Cigarettes`, `Cigarrillo`], [`Álcool`, `Alcohol`, `Alcohol`], [`Pornografia`, `Pornography`, `Pornografía`],
    [`Redes sociais`, `Social media`, `Redes sociales`], [`Jogos`, `Gaming`, `Videojuegos`], [`Apostas`, `Gambling`, `Apuestas`],
    [`Açúcar`, `Sugar`, `Azúcar`], [`Maconha`, `Marijuana`, `Marihuana`], [`Compras`, `Shopping`, `Compras`],
    [`Estresse`, `Stress`, `Estrés`], [`Tédio`, `Boredom`, `Aburrimiento`], [`Solidão`, `Loneliness`, `Soledad`], [`Ansiedade`, `Anxiety`, `Ansiedad`],
    [`Tristeza`, `Sadness`, `Tristeza`], [`Cansaço`, `Tiredness`, `Cansancio`], [`Fome`, `Hunger`, `Hambre`], [`Raiva`, `Anger`, `Ira`],
    [`Festa / social`, `Party / social`, `Fiesta / social`], [`Hábito / horário`, `Habit / time of day`, `Hábito / horario`],
    [`Viu algo que lembrou`, `Saw something that reminded me`, `Vi algo que me lo recordó`], [`Outro`, `Other`, `Otro`],
    [`Péssimo`, `Awful`, `Pésimo`], [`Ruim`, `Bad`, `Mal`], [`Ok`, `Okay`, `Regular`], [`Bem`, `Good`, `Bien`], [`Ótimo`, `Great`, `Genial`],

    // Frases do dia
    [`Um dia de cada vez. Só hoje.`, `One day at a time. Just today.`, `Un día a la vez. Solo hoy.`],
    [`A fissura é uma onda: ela sobe, chega no pico e passa.`, `A craving is a wave: it rises, peaks and passes.`, `El antojo es una ola: sube, llega al pico y pasa.`],
    [`Você não precisa vencer para sempre. Só os próximos 15 minutos.`, `You don't have to win forever. Just the next 15 minutes.`, `No tienes que ganar para siempre. Solo los próximos 15 minutos.`],
    [`Recair não apaga o que você aprendeu. Recomeçar é parte do caminho.`, `Relapsing doesn't erase what you learned. Starting over is part of the path.`, `Recaer no borra lo que aprendiste. Volver a empezar es parte del camino.`],
    [`Cada "não" que você diz fortalece o próximo.`, `Every "no" you say makes the next one stronger.`, `Cada "no" que dices fortalece el siguiente.`],
    [`Você é maior do que esta vontade.`, `You are bigger than this craving.`, `Eres más grande que estas ganas.`],
    [`O desconforto de agora é o preço da liberdade de amanhã.`, `Today's discomfort is the price of tomorrow's freedom.`, `La incomodidad de ahora es el precio de la libertad de mañana.`],
    [`Progresso, não perfeição.`, `Progress, not perfection.`, `Progreso, no perfección.`],
    [`O seu cérebro está se reconstruindo. Dê tempo a ele.`, `Your brain is rebuilding itself. Give it time.`, `Tu cerebro se está reconstruyendo. Dale tiempo.`],
    [`Você já passou por 100% dos seus piores dias até aqui.`, `You've made it through 100% of your worst days so far.`, `Ya superaste el 100% de tus peores días hasta aquí.`],

    // Categorias de afirmações
    [`Bíblia`, `Bible`, `Biblia`], [`Propósito e sonhos`, `Purpose and dreams`, `Propósito y sueños`], [`Prosperidade`, `Prosperity`, `Prosperidad`],
    [`Trabalho`, `Work`, `Trabajo`], [`Relacionamentos`, `Relationships`, `Relaciones`], [`Família`, `Family`, `Familia`], [`Saúde`, `Health`, `Salud`],
    [`Confiança`, `Confidence`, `Confianza`], [`Liberdade`, `Freedom`, `Libertad`], [`Força`, `Strength`, `Fuerza`], [`Amor-próprio`, `Self-love`, `Amor propio`],
    [`Calma`, `Calm`, `Calma`], [`Recomeço`, `Fresh start`, `Nuevo comienzo`], [`Gratidão`, `Gratitude`, `Gratitud`],

    // Afirmações
    [`Eu tenho um propósito, e cada dia me aproxima dele.`, `I have a purpose, and every day brings me closer to it.`, `Tengo un propósito, y cada día me acerca a él.`],
    [`Meus sonhos são possíveis, e eu trabalho por eles.`, `My dreams are possible, and I work for them.`, `Mis sueños son posibles, y trabajo por ellos.`],
    [`Eu sou o autor da minha história.`, `I am the author of my story.`, `Soy el autor de mi historia.`],
    [`Eu enxergo o futuro que estou construindo.`, `I can see the future I'm building.`, `Veo el futuro que estoy construyendo.`],
    [`Pequenas ações diárias realizam grandes sonhos.`, `Small daily actions make big dreams come true.`, `Pequeñas acciones diarias hacen realidad grandes sueños.`],
    [`Eu nasci para crescer e florescer.`, `I was born to grow and flourish.`, `Nací para crecer y florecer.`],
    [`Eu sigo em frente mesmo quando o caminho é longo.`, `I keep going even when the road is long.`, `Sigo adelante aunque el camino sea largo.`],
    [`A minha vida tem significado.`, `My life has meaning.`, `Mi vida tiene sentido.`],
    [`Eu mereço viver os meus sonhos.`, `I deserve to live my dreams.`, `Merezco vivir mis sueños.`],
    [`Eu transformo planos em ação.`, `I turn plans into action.`, `Convierto los planes en acción.`],
    [`O melhor da minha vida ainda está por vir.`, `The best of my life is yet to come.`, `Lo mejor de mi vida aún está por venir.`],
    [`Eu acordo com motivação para construir o meu futuro.`, `I wake up motivated to build my future.`, `Me despierto con ganas de construir mi futuro.`],
    [`Eu sou próspero e administro bem o que recebo.`, `I am prosperous and I manage well what I receive.`, `Soy próspero y administro bien lo que recibo.`],
    [`O dinheiro chega até mim de formas honestas e abundantes.`, `Money comes to me in honest and abundant ways.`, `El dinero llega a mí de formas honestas y abundantes.`],
    [`Eu tomo decisões financeiras sábias.`, `I make wise financial decisions.`, `Tomo decisiones financieras sabias.`],
    [`Eu mereço abundância em todas as áreas da minha vida.`, `I deserve abundance in every area of my life.`, `Merezco abundancia en todas las áreas de mi vida.`],
    [`Eu sou grato pelo que tenho e abro espaço para mais.`, `I'm grateful for what I have and I make room for more.`, `Agradezco lo que tengo y abro espacio para más.`],
    [`Eu construo riqueza com disciplina e paciência.`, `I build wealth with discipline and patience.`, `Construyo riqueza con disciplina y paciencia.`],
    [`Cada real que economizo é um passo para a minha liberdade.`, `Every dollar I save is a step toward my freedom.`, `Cada euro que ahorro es un paso hacia mi libertad.`],
    [`Eu atraio boas oportunidades.`, `I attract good opportunities.`, `Atraigo buenas oportunidades.`],
    [`Eu sou generoso, e a generosidade volta para mim.`, `I am generous, and generosity comes back to me.`, `Soy generoso, y la generosidad vuelve a mí.`],
    [`Eu tenho uma relação saudável com o dinheiro.`, `I have a healthy relationship with money.`, `Tengo una relación sana con el dinero.`],
    [`Meu trabalho gera valor e prosperidade.`, `My work creates value and prosperity.`, `Mi trabajo genera valor y prosperidad.`],
    [`Eu planto hoje o que vou colher amanhã.`, `Today I plant what I'll harvest tomorrow.`, `Hoy siembro lo que cosecharé mañana.`],
    [`Eu sou competente no que faço.`, `I am good at what I do.`, `Soy competente en lo que hago.`],
    [`Eu faço o meu trabalho com excelência.`, `I do my work with excellence.`, `Hago mi trabajo con excelencia.`],
    [`Eu sou capaz de aprender qualquer coisa.`, `I can learn anything.`, `Soy capaz de aprender cualquier cosa.`],
    [`Meu esforço é reconhecido e recompensado.`, `My effort is recognized and rewarded.`, `Mi esfuerzo es reconocido y recompensado.`],
    [`Eu encaro desafios no trabalho como oportunidades.`, `I see challenges at work as opportunities.`, `Veo los desafíos en el trabajo como oportunidades.`],
    [`Eu tenho foco e termino o que começo.`, `I stay focused and finish what I start.`, `Tengo foco y termino lo que empiezo.`],
    [`Eu contribuo com ideias valiosas.`, `I contribute valuable ideas.`, `Aporto ideas valiosas.`],
    [`Eu cresço profissionalmente a cada dia.`, `I grow professionally every day.`, `Crezco profesionalmente cada día.`],
    [`Eu sou confiável, e as pessoas contam comigo.`, `I am reliable, and people count on me.`, `Soy confiable, y la gente cuenta conmigo.`],
    [`Eu escolho ser produtivo hoje.`, `I choose to be productive today.`, `Elijo ser productivo hoy.`],
    [`Meus talentos abrem portas.`, `My talents open doors.`, `Mis talentos abren puertas.`],
    [`Eu lidero pelo exemplo.`, `I lead by example.`, `Lidero con el ejemplo.`],
    [`Eu atraio relacionamentos saudáveis e verdadeiros.`, `I attract healthy, genuine relationships.`, `Atraigo relaciones sanas y verdaderas.`],
    [`Eu amo e sou amado.`, `I love and I am loved.`, `Amo y soy amado.`],
    [`Eu me comunico com calma e clareza.`, `I communicate calmly and clearly.`, `Me comunico con calma y claridad.`],
    [`Eu escuto com atenção e falo com respeito.`, `I listen carefully and speak with respect.`, `Escucho con atención y hablo con respeto.`],
    [`Eu mereço pessoas que me valorizam.`, `I deserve people who value me.`, `Merezco personas que me valoren.`],
    [`Eu sei colocar limites com amor.`, `I know how to set boundaries with love.`, `Sé poner límites con amor.`],
    [`Eu perdoo e me liberto do peso do passado.`, `I forgive and free myself from the weight of the past.`, `Perdono y me libero del peso del pasado.`],
    [`Minhas amizades me fortalecem.`, `My friendships make me stronger.`, `Mis amistades me fortalecen.`],
    [`Eu ofereço o melhor de mim a quem amo.`, `I give my best to those I love.`, `Doy lo mejor de mí a quienes amo.`],
    [`Eu sou paciente com as pessoas e comigo.`, `I am patient with people and with myself.`, `Soy paciente con los demás y conmigo.`],
    [`Eu construo pontes, não muros.`, `I build bridges, not walls.`, `Construyo puentes, no muros.`],
    [`O amor guia as minhas atitudes.`, `Love guides my actions.`, `El amor guía mis actitudes.`],
    [`Minha família é a minha base.`, `My family is my foundation.`, `Mi familia es mi base.`],
    [`Eu sou presente para quem eu amo.`, `I am present for the people I love.`, `Estoy presente para quienes amo.`],
    [`Eu construo um lar de paz.`, `I build a peaceful home.`, `Construyo un hogar en paz.`],
    [`Eu sou um exemplo para a minha família.`, `I am an example for my family.`, `Soy un ejemplo para mi familia.`],
    [`Eu valorizo cada momento com os meus.`, `I treasure every moment with my loved ones.`, `Valoro cada momento con los míos.`],
    [`O amor da minha família me sustenta.`, `My family's love sustains me.`, `El amor de mi familia me sostiene.`],
    [`Eu cuido da minha família com carinho e responsabilidade.`, `I care for my family with love and responsibility.`, `Cuido de mi familia con cariño y responsabilidad.`],
    [`Na minha casa há respeito, alegria e união.`, `In my home there is respect, joy and unity.`, `En mi casa hay respeto, alegría y unión.`],
    [`Eu deixo um legado de amor.`, `I leave a legacy of love.`, `Dejo un legado de amor.`],
    [`Eu tenho tempo para quem importa.`, `I make time for the people who matter.`, `Tengo tiempo para quienes importan.`],
    [`Minha família se orgulha de mim.`, `My family is proud of me.`, `Mi familia está orgullosa de mí.`],
    [`Juntos, nós somos mais fortes.`, `Together, we are stronger.`, `Juntos somos más fuertes.`],
    [`Eu escolho alimentos que nutrem o meu corpo.`, `I choose foods that nourish my body.`, `Elijo alimentos que nutren mi cuerpo.`],
    [`Meu corpo é forte e saudável.`, `My body is strong and healthy.`, `Mi cuerpo es fuerte y sano.`],
    [`Eu durmo bem e acordo renovado.`, `I sleep well and wake up refreshed.`, `Duermo bien y me despierto renovado.`],
    [`Eu gosto de movimentar o meu corpo.`, `I enjoy moving my body.`, `Me gusta mover mi cuerpo.`],
    [`Eu bebo água e cuido de mim.`, `I drink water and take care of myself.`, `Bebo agua y me cuido.`],
    [`A cada dia minha saúde melhora.`, `My health gets better every day.`, `Cada día mi salud mejora.`],
    [`Eu respeito os limites do meu corpo.`, `I respect my body's limits.`, `Respeto los límites de mi cuerpo.`],
    [`Eu tenho energia para viver bem.`, `I have the energy to live well.`, `Tengo energía para vivir bien.`],
    [`Minha mente e meu corpo estão em equilíbrio.`, `My mind and body are in balance.`, `Mi mente y mi cuerpo están en equilibrio.`],
    [`Eu cuido da minha saúde mental com o mesmo carinho.`, `I care for my mental health with the same love.`, `Cuido de mi salud mental con el mismo cariño.`],
    [`Eu sou grato pelo meu corpo.`, `I am grateful for my body.`, `Agradezco mi cuerpo.`],
    [`Saúde é a minha prioridade.`, `Health is my priority.`, `La salud es mi prioridad.`],
    [`Eu confio em mim.`, `I trust myself.`, `Confío en mí.`], [`Eu sou capaz.`, `I am capable.`, `Soy capaz.`],
    [`Eu acredito no meu potencial.`, `I believe in my potential.`, `Creo en mi potencial.`],
    [`Eu mereço ocupar o meu espaço.`, `I deserve to take up my space.`, `Merezco ocupar mi lugar.`],
    [`Minha voz importa.`, `My voice matters.`, `Mi voz importa.`],
    [`Eu enfrento meus medos com coragem.`, `I face my fears with courage.`, `Enfrento mis miedos con valentía.`],
    [`Eu tomo boas decisões.`, `I make good decisions.`, `Tomo buenas decisiones.`],
    [`Eu não preciso da aprovação de ninguém para ser quem sou.`, `I don't need anyone's approval to be who I am.`, `No necesito la aprobación de nadie para ser quien soy.`],
    [`Eu sou único, e isso é a minha força.`, `I am unique, and that is my strength.`, `Soy único, y esa es mi fuerza.`],
    [`Eu me sinto seguro sendo eu mesmo.`, `I feel safe being myself.`, `Me siento seguro siendo yo mismo.`],
    [`Eu sou suficiente exatamente agora.`, `I am enough right now.`, `Soy suficiente justo ahora.`],
    [`Eu vou conseguir.`, `I will make it.`, `Lo voy a lograr.`],
    [`Eu sou livre. Nenhum vício decide por mim.`, `I am free. No addiction decides for me.`, `Soy libre. Ningún vicio decide por mí.`],
    [`Eu escolho a minha liberdade, um dia de cada vez.`, `I choose my freedom, one day at a time.`, `Elijo mi libertad, un día a la vez.`],
    [`Eu sou maior do que qualquer vontade passageira.`, `I am bigger than any passing craving.`, `Soy más grande que cualquier ganas pasajeras.`],
    [`Meu corpo está se curando a cada dia sem o vício.`, `My body heals more each day without the habit.`, `Mi cuerpo se sana cada día sin el vicio.`],
    [`Eu não preciso disso para ser feliz.`, `I don't need it to be happy.`, `No necesito eso para ser feliz.`],
    [`Cada dia limpo me deixa mais forte.`, `Every clean day makes me stronger.`, `Cada día limpio me hace más fuerte.`],
    [`Eu sou dono das minhas escolhas.`, `I own my choices.`, `Soy dueño de mis decisiones.`],
    [`A vontade passa. A minha decisão fica.`, `The craving passes. My decision stays.`, `Las ganas pasan. Mi decisión se queda.`],
    [`Eu mereço uma vida sem correntes.`, `I deserve a life without chains.`, `Merezco una vida sin cadenas.`],
    [`Eu troco o alívio rápido pela paz duradoura.`, `I trade quick relief for lasting peace.`, `Cambio el alivio rápido por la paz duradera.`],
    [`Meu cérebro está se reconstruindo, e eu dou tempo a ele.`, `My brain is rebuilding, and I give it time.`, `Mi cerebro se está reconstruyendo, y le doy tiempo.`],
    [`Eu sou a prova de que é possível mudar.`, `I am proof that change is possible.`, `Soy la prueba de que es posible cambiar.`],
    [`Hoje eu digo sim para mim e não para o vício.`, `Today I say yes to me and no to the habit.`, `Hoy digo sí a mí y no al vicio.`],
    [`Eu estou me tornando quem eu sempre quis ser.`, `I am becoming who I always wanted to be.`, `Me estoy convirtiendo en quien siempre quise ser.`],
    [`Eu controlo meus hábitos. Eles não me controlam.`, `I control my habits. They don't control me.`, `Yo controlo mis hábitos. Ellos no me controlan.`],
    [`Eu sou forte.`, `I am strong.`, `Soy fuerte.`], [`Eu sou capaz de fazer coisas difíceis.`, `I can do hard things.`, `Soy capaz de hacer cosas difíciles.`],
    [`Eu já sobrevivi a todos os meus piores dias.`, `I've survived every one of my worst days.`, `Ya sobreviví a todos mis peores días.`],
    [`O desconforto não me derruba. Ele me fortalece.`, `Discomfort doesn't knock me down. It makes me stronger.`, `La incomodidad no me derriba. Me fortalece.`],
    [`Eu tenho tudo de que preciso para vencer hoje.`, `I have everything I need to win today.`, `Tengo todo lo que necesito para vencer hoy.`],
    [`Eu sou corajoso o bastante para mudar.`, `I am brave enough to change.`, `Soy lo bastante valiente para cambiar.`],
    [`Cada "não" que eu digo me deixa mais firme.`, `Every "no" I say makes me steadier.`, `Cada "no" que digo me hace más firme.`],
    [`Eu sou disciplinado e constante.`, `I am disciplined and consistent.`, `Soy disciplinado y constante.`],
    [`Eu cumpro as promessas que faço a mim mesmo.`, `I keep the promises I make to myself.`, `Cumplo las promesas que me hago.`],
    [`Desafios me fazem crescer.`, `Challenges help me grow.`, `Los desafíos me hacen crecer.`],
    [`Eu não desisto de mim.`, `I don't give up on myself.`, `No me rindo conmigo.`],
    [`A minha força vem de dentro.`, `My strength comes from within.`, `Mi fuerza viene de dentro.`],
    [`Eu sou mais resistente do que imagino.`, `I am more resilient than I think.`, `Soy más resistente de lo que imagino.`],
    [`Eu enfrento a vontade de cabeça erguida.`, `I face the craving with my head held high.`, `Enfrento las ganas con la cabeza en alto.`],
    [`Eu sou suficiente.`, `I am enough.`, `Soy suficiente.`],
    [`Eu mereço ser amado, inclusive por mim.`, `I deserve to be loved, including by myself.`, `Merezco ser amado, también por mí.`],
    [`Eu me trato com gentileza.`, `I treat myself with kindness.`, `Me trato con amabilidad.`],
    [`Eu sou digno de uma vida boa.`, `I am worthy of a good life.`, `Soy digno de una buena vida.`],
    [`Eu me orgulho de quem estou me tornando.`, `I'm proud of who I'm becoming.`, `Estoy orgulloso de en quién me estoy convirtiendo.`],
    [`Eu cuido do meu corpo porque ele é meu lar.`, `I take care of my body because it is my home.`, `Cuido mi cuerpo porque es mi hogar.`],
    [`Eu sou importante.`, `I matter.`, `Soy importante.`],
    [`Eu aceito minhas falhas e continuo crescendo.`, `I accept my flaws and keep growing.`, `Acepto mis fallas y sigo creciendo.`],
    [`Eu falo comigo como falaria com alguém que amo.`, `I talk to myself the way I'd talk to someone I love.`, `Me hablo como le hablaría a alguien que amo.`],
    [`Eu mereço paz.`, `I deserve peace.`, `Merezco paz.`],
    [`Eu sou valioso exatamente como sou.`, `I am valuable exactly as I am.`, `Soy valioso tal como soy.`],
    [`Eu me perdoo e sigo em frente.`, `I forgive myself and move on.`, `Me perdono y sigo adelante.`],
    [`Eu escolho me respeitar.`, `I choose to respect myself.`, `Elijo respetarme.`],
    [`Minha história não define o meu valor.`, `My story doesn't define my worth.`, `Mi historia no define mi valor.`],
    [`Eu estou em paz neste momento.`, `I am at peace in this moment.`, `Estoy en paz en este momento.`],
    [`Eu respiro fundo e solto a tensão.`, `I breathe deeply and release the tension.`, `Respiro hondo y suelto la tensión.`],
    [`Esta sensação é passageira.`, `This feeling will pass.`, `Esta sensación es pasajera.`],
    [`Eu estou seguro aqui e agora.`, `I am safe here and now.`, `Estoy a salvo aquí y ahora.`],
    [`Eu não preciso resolver tudo hoje.`, `I don't need to solve everything today.`, `No necesito resolverlo todo hoy.`],
    [`Eu solto o que não posso controlar.`, `I let go of what I can't control.`, `Suelto lo que no puedo controlar.`],
    [`Minha mente está ficando mais leve.`, `My mind is getting lighter.`, `Mi mente se está volviendo más ligera.`],
    [`Eu acolho o que sinto sem precisar fugir.`, `I welcome what I feel without running away.`, `Acojo lo que siento sin necesidad de huir.`],
    [`Eu sou calmo como o mar depois da onda.`, `I am calm like the sea after the wave.`, `Estoy en calma como el mar después de la ola.`],
    [`Eu vou devagar, e está tudo bem.`, `I go slowly, and that's okay.`, `Voy despacio, y está bien.`],
    [`A ansiedade não me governa.`, `Anxiety doesn't rule me.`, `La ansiedad no me gobierna.`],
    [`Eu volto para o presente com cada respiração.`, `I come back to the present with every breath.`, `Vuelvo al presente con cada respiración.`],
    [`Eu tenho tempo.`, `I have time.`, `Tengo tiempo.`], [`O silêncio também me fortalece.`, `Silence makes me stronger too.`, `El silencio también me fortalece.`],
    [`Hoje é um novo começo.`, `Today is a new beginning.`, `Hoy es un nuevo comienzo.`],
    [`Recair não apaga o que eu aprendi.`, `Relapsing doesn't erase what I learned.`, `Recaer no borra lo que aprendí.`],
    [`Eu sempre posso recomeçar.`, `I can always start again.`, `Siempre puedo volver a empezar.`],
    [`Meu passado não decide o meu futuro.`, `My past doesn't decide my future.`, `Mi pasado no decide mi futuro.`],
    [`Eu aprendo com cada tropeço.`, `I learn from every stumble.`, `Aprendo de cada tropiezo.`],
    [`Cada manhã me dá uma nova chance.`, `Every morning gives me a new chance.`, `Cada mañana me da una nueva oportunidad.`],
    [`Eu sou maior do que o meu pior dia.`, `I am bigger than my worst day.`, `Soy más grande que mi peor día.`],
    [`Eu me levanto quantas vezes for preciso.`, `I get back up as many times as it takes.`, `Me levanto tantas veces como haga falta.`],
    [`O caminho tem curvas, e eu continuo andando.`, `The road has curves, and I keep walking.`, `El camino tiene curvas, y sigo andando.`],
    [`Eu escolho tentar de novo.`, `I choose to try again.`, `Elijo intentarlo de nuevo.`],
    [`Eu não estou atrasado. Estou no meu tempo.`, `I'm not behind. I'm on my own time.`, `No voy tarde. Voy a mi ritmo.`],
    [`Pequenos passos também me levam longe.`, `Small steps take me far too.`, `Los pasos pequeños también me llevan lejos.`],
    [`Hoje eu faço melhor do que ontem.`, `Today I do better than yesterday.`, `Hoy lo hago mejor que ayer.`],
    [`Eu sou grato por estar vivo hoje.`, `I'm grateful to be alive today.`, `Agradezco estar vivo hoy.`],
    [`Eu sou grato pelo meu corpo, que se recupera.`, `I'm grateful for my body, which is healing.`, `Agradezco mi cuerpo, que se recupera.`],
    [`Eu sou grato pelas pessoas que torcem por mim.`, `I'm grateful for the people rooting for me.`, `Agradezco a las personas que me apoyan.`],
    [`Eu enxergo as coisas boas da minha vida.`, `I see the good things in my life.`, `Veo las cosas buenas de mi vida.`],
    [`Eu agradeço por cada dia livre.`, `I'm thankful for every free day.`, `Agradezco cada día libre.`],
    [`A vida me dá motivos para seguir.`, `Life gives me reasons to keep going.`, `La vida me da motivos para seguir.`],
    [`Eu valorizo as pequenas vitórias.`, `I value the small wins.`, `Valoro las pequeñas victorias.`],
    [`Hoje eu escolho a gratidão.`, `Today I choose gratitude.`, `Hoy elijo la gratitud.`],
    [`Eu sou grato por ter coragem de mudar.`, `I'm grateful for the courage to change.`, `Agradezco tener el valor de cambiar.`],
    [`Eu tenho mais do que preciso.`, `I have more than I need.`, `Tengo más de lo que necesito.`],
    [`Cada respiração é um presente.`, `Every breath is a gift.`, `Cada respiración es un regalo.`],
    [`Eu agradeço a mim mesmo por não desistir.`, `I thank myself for not giving up.`, `Me agradezco a mí mismo por no rendirme.`],
    [`Eu sou livre.`, `I am free.`, `Soy libre.`],

    // Distrações
    [`Beba um copo grande de água gelada, devagar.`, `Drink a big glass of cold water, slowly.`, `Bebe un vaso grande de agua fría, despacio.`],
    [`Saia para uma caminhada de 10 minutos.`, `Go for a 10-minute walk.`, `Sal a caminar 10 minutos.`],
    [`Tome um banho (frio, se aguentar).`, `Take a shower (cold, if you can handle it).`, `Date una ducha (fría, si aguantas).`],
    [`Faça 20 polichinelos ou flexões.`, `Do 20 jumping jacks or push-ups.`, `Haz 20 saltos de tijera o flexiones.`],
    [`Ligue ou mande mensagem para alguém de confiança.`, `Call or text someone you trust.`, `Llama o escribe a alguien de confianza.`],
    [`Escove os dentes.`, `Brush your teeth.`, `Cepíllate los dientes.`],
    [`Coloque uma música que você ama e cante junto.`, `Put on a song you love and sing along.`, `Pon una canción que te encante y canta.`],
    [`Arrume uma gaveta ou um canto da casa.`, `Tidy a drawer or a corner of your home.`, `Ordena un cajón o un rincón de la casa.`],
    [`Escreva no diário o que está sentindo.`, `Write in your journal how you're feeling.`, `Escribe en el diario lo que sientes.`],
    [`Mastigue um chiclete ou coma uma fruta.`, `Chew gum or eat a piece of fruit.`, `Mastica chicle o come una fruta.`],
    [`Saia do lugar onde você está agora.`, `Leave the place you're in right now.`, `Sal del lugar donde estás ahora.`],
    [`Faça 10 respirações profundas na janela.`, `Take 10 deep breaths by a window.`, `Haz 10 respiraciones profundas junto a la ventana.`],
    [`Assista a um vídeo engraçado ou educativo (fora do gatilho).`, `Watch a funny or educational video (away from the trigger).`, `Mira un video gracioso o educativo (lejos del detonante).`],
    [`Desenhe, rabisque ou pinte qualquer coisa.`, `Draw, doodle or paint anything.`, `Dibuja, garabatea o pinta lo que sea.`],
    [`Faça um alongamento de 5 minutos.`, `Do 5 minutes of stretching.`, `Haz 5 minutos de estiramiento.`],
    [`Cozinhe algo simples.`, `Cook something simple.`, `Cocina algo sencillo.`],
    [`Leia 5 páginas de um livro.`, `Read 5 pages of a book.`, `Lee 5 páginas de un libro.`],
    [`Mande uma mensagem de gratidão a alguém.`, `Send someone a thank-you message.`, `Envía un mensaje de agradecimiento a alguien.`],

    // Mini diário
    [`Pelo que você é grato hoje?`, `What are you grateful for today?`, `¿Por qué estás agradecido hoy?`],
    [`Qual foi a sua pequena vitória de hoje?`, `What was your small win today?`, `¿Cuál fue tu pequeña victoria de hoy?`],
    [`O que te deu vontade hoje, e como você lidou?`, `What triggered a craving today, and how did you handle it?`, `¿Qué te dio ganas hoy y cómo lo manejaste?`],
    [`Como o seu corpo está se sentindo?`, `How is your body feeling?`, `¿Cómo se siente tu cuerpo?`],
    [`O que você quer fazer com o tempo e o dinheiro que está economizando?`, `What do you want to do with the time and money you're saving?`, `¿Qué quieres hacer con el tiempo y el dinero que estás ahorrando?`],
    [`Quem te apoiou hoje (ou quem você pode procurar)?`, `Who supported you today (or who could you reach out to)?`, `¿Quién te apoyó hoy (o a quién puedes buscar)?`],
    [`O que te deixou em paz hoje?`, `What brought you peace today?`, `¿Qué te dio paz hoy?`],
    [`O que você diria para você de um mês atrás?`, `What would you tell yourself from a month ago?`, `¿Qué le dirías a tu yo de hace un mes?`],
    [`Qual situação você quer evitar amanhã?`, `What situation do you want to avoid tomorrow?`, `¿Qué situación quieres evitar mañana?`],
    [`Do que você se orgulha hoje?`, `What are you proud of today?`, `¿De qué estás orgulloso hoy?`],
    [`O que te fez sorrir hoje?`, `What made you smile today?`, `¿Qué te hizo sonreír hoy?`],
    [`Qual é a sua intenção para amanhã?`, `What is your intention for tomorrow?`, `¿Cuál es tu intención para mañana?`],
    [`O que você aprendeu sobre você esta semana?`, `What did you learn about yourself this week?`, `¿Qué aprendiste sobre ti esta semana?`],
    [`Que hábito bom você quer colocar no lugar do vício?`, `What good habit do you want in place of the old one?`, `¿Qué buen hábito quieres poner en lugar del vicio?`],

    // Formulário de vício
    [`Novo vício`, `New habit to quit`, `Nuevo vicio`], [`Ajuste os detalhes.`, `Adjust the details.`, `Ajusta los detalles.`],
    [`Escolha um modelo ou escreva o seu.`, `Pick a template or write your own.`, `Elige una plantilla o escribe la tuya.`],
    [`Ex.: Cigarro`, `E.g.: Cigarettes`, `Ej.: Cigarrillo`], [`Livre desde`, `Free since`, `Libre desde`],
    [`Gasto por dia (R$)`, `Spent per day ($)`, `Gasto por día (€)`], [`Horas por dia`, `Hours per day`, `Horas por día`],
    [`Usamos isso para calcular quanto dinheiro e tempo você já recuperou.`, `We use this to calculate how much money and time you've regained.`, `Lo usamos para calcular cuánto dinero y tiempo ya recuperaste.`],
    [`Começar contador`, `Start counter`, `Iniciar contador`], [`Excluir este vício`, `Delete this habit`, `Eliminar este vicio`],
    [`Dê um nome`, `Give it a name`, `Ponle un nombre`], [`Salvo`, `Saved`, `Guardado`],
    [`Contador iniciado. Você consegue! 💚`, `Counter started. You can do it! 💚`, `Contador iniciado. ¡Tú puedes! 💚`],
    [`Excluir este vício e todo o histórico dele? Isso não pode ser desfeito.`, `Delete this habit and all its history? This can't be undone.`, `¿Eliminar este vicio y todo su historial? No se puede deshacer.`],

    // Fissura e recaída
    [`🌊 Registrar fissura`, `🌊 Log a craving`, `🌊 Registrar antojo`],
    [`Anotar a vontade ajuda a entender seus gatilhos.`, `Writing down cravings helps you understand your triggers.`, `Anotar las ganas ayuda a entender tus detonantes.`],
    [`Intensidade:`, `Intensity:`, `Intensidad:`], [`O que provocou?`, `What triggered it?`, `¿Qué lo provocó?`],
    [`Você resistiu?`, `Did you resist?`, `¿Resististe?`], [`💪 Sim, resisti`, `💪 Yes, I resisted`, `💪 Sí, resistí`], [`Ainda não`, `Not yet`, `Todavía no`],
    [`Notas (opcional)`, `Notes (optional)`, `Notas (opcional)`],
    [`Onde eu estava, o que senti, o que me ajudou...`, `Where I was, what I felt, what helped...`, `Dónde estaba, qué sentí, qué me ayudó...`],
    [`Mais uma onda vencida 🌊💪`, `Another wave beaten 🌊💪`, `Otra ola vencida 🌊💪`],
    [`Vamos passar por isso juntos`, `Let's get through this together`, `Vamos a superarlo juntos`],
    [`Tudo bem. Respira.`, `It's okay. Breathe.`, `Está bien. Respira.`],
    [`Uma recaída não apaga os`, `A relapse doesn't erase the`, `Una recaída no borra los`],
    [`que você conquistou. Ela é informação: o que dá para aprender com ela?`, `you've achieved. It's information: what can you learn from it?`, `que conquistaste. Es información: ¿qué puedes aprender de ella?`],
    [`O que aconteceu? (opcional)`, `What happened? (optional)`, `¿Qué pasó? (opcional)`],
    [`Qual foi o gatilho? O que você faria diferente?`, `What was the trigger? What would you do differently?`, `¿Cuál fue el detonante? ¿Qué harías diferente?`],
    [`Quando foi?`, `When was it?`, `¿Cuándo fue?`], [`Recomeçar o contador`, `Restart the counter`, `Reiniciar el contador`],
    [`Dia 1 de novo. Você já sabe o caminho 💚`, `Day 1 again. You already know the way 💚`, `Día 1 otra vez. Ya conoces el camino 💚`],

    // SOS
    [`Essa vontade vai passar.`, `This craving will pass.`, `Estas ganas van a pasar.`],
    [`Uma fissura costuma atingir o pico e diminuir em`, `A craving usually peaks and fades within`, `Un antojo suele llegar al pico y bajar en`],
    [`15 a 30 minutos`, `15 to 30 minutes`, `15 a 30 minutos`],
    [`. Você não precisa resistir para sempre — só até a onda passar. Escolha uma ferramenta:`, `. You don't have to resist forever — just until the wave passes. Pick a tool:`, `. No tienes que resistir para siempre — solo hasta que pase la ola. Elige una herramienta:`],
    [`Respiração guiada`, `Guided breathing`, `Respiración guiada`],
    [`Respiração quadrada 4-4-4-4. Acalma o corpo em 2 minutos.`, `Box breathing 4-4-4-4. Calms your body in 2 minutes.`, `Respiración cuadrada 4-4-4-4. Calma el cuerpo en 2 minutos.`],
    [`Surfar a fissura (15 min)`, `Surf the craving (15 min)`, `Surfear el antojo (15 min)`],
    [`Observe a vontade subir e descer, sem obedecer.`, `Watch the craving rise and fall, without obeying it.`, `Observa las ganas subir y bajar, sin obedecerlas.`],
    [`Técnica 5-4-3-2-1`, `5-4-3-2-1 technique`, `Técnica 5-4-3-2-1`],
    [`Traga sua mente de volta para o presente.`, `Bring your mind back to the present.`, `Trae tu mente de vuelta al presente.`],
    [`Seus motivos, sonhos e as pessoas por quem você vence.`, `Your reasons, dreams and the people you win for.`, `Tus motivos, sueños y las personas por las que vences.`],
    [`Palavra de força`, `Words of strength`, `Palabra de fuerza`],
    [`Versículos e uma oração para este momento.`, `Verses and a prayer for this moment.`, `Versículos y una oración para este momento.`],
    [`Rode o filme até o fim`, `Play the tape forward`, `Mira la película hasta el final`],
    [`Imagine o que acontece 1h, 1 dia depois de ceder.`, `Imagine what happens 1 hour, 1 day after giving in.`, `Imagina qué pasa 1 hora, 1 día después de ceder.`],
    [`Checagem HALT`, `HALT check`, `Revisión HALT`],
    [`Fome, Raiva, Solidão ou Cansaço?`, `Hungry, Angry, Lonely or Tired?`, `¿Hambre, Ira, Soledad o Cansancio?`],
    [`Me dê algo pra fazer`, `Give me something to do`, `Dame algo que hacer`],
    [`Uma distração saudável aleatória.`, `A random healthy distraction.`, `Una distracción sana al azar.`],
    [`Todas as técnicas`, `All techniques`, `Todas las técnicas`],
    [`15 técnicas explicadas para contornar a vontade.`, `15 techniques explained to get past the craving.`, `15 técnicas explicadas para superar las ganas.`],
    [`Precisa conversar com alguém agora?`, `Need to talk to someone right now?`, `¿Necesitas hablar con alguien ahora?`],
    [`CVV — Centro de Valorização da Vida, 24h, gratuito:`, `In Brazil, CVV (Centro de Valorização da Vida), 24h, free:`, `En Brasil, CVV (Centro de Valorização da Vida), 24h, gratis:`],
    [`ligue 188`, `call 188`, `llama al 188`],
    [`Para álcool e drogas, procure o`, `For alcohol and drugs in Brazil, look for the`, `Para alcohol y drogas en Brasil, busca el`],
    [`da sua cidade (atendimento gratuito pelo SUS). Em emergência médica,`, `in your city (free public care). Outside Brazil, call your local emergency number or crisis line. Medical emergency in Brazil:`, `de tu ciudad (atención gratuita del SUS). Fuera de Brasil, llama al número de emergencias o a una línea de crisis local. Emergencia médica en Brasil:`],
    [`🫁 Respiração quadrada`, `🫁 Box breathing`, `🫁 Respiración cuadrada`],
    [`Siga o círculo. Inspire pelo nariz, solte pela boca.`, `Follow the circle. Breathe in through your nose, out through your mouth.`, `Sigue el círculo. Inhala por la nariz, exhala por la boca.`],
    [`Prepare-se`, `Get ready`, `Prepárate`], [`Terminar`, `Finish`, `Terminar`],
    [`Inspire`, `Breathe in`, `Inhala`], [`Segure`, `Hold`, `Sostén`], [`Expire`, `Breathe out`, `Exhala`], [`Muito bem 💚`, `Well done 💚`, `Muy bien 💚`],
    [`⏱️ Surfando a fissura`, `⏱️ Surfing the craving`, `⏱️ Surfeando el antojo`],
    [`Note a vontade. Onde ela está no seu corpo? Peito, garganta, estômago?`, `Notice the craving. Where is it in your body? Chest, throat, stomach?`, `Nota las ganas. ¿Dónde están en tu cuerpo? ¿Pecho, garganta, estómago?`],
    [`Não lute contra ela. Só observe, como uma onda no mar.`, `Don't fight it. Just watch it, like a wave in the sea.`, `No luches contra ellas. Solo obsérvalas, como una ola en el mar.`],
    [`Dê uma nota de 0 a 10 para a intensidade agora.`, `Rate the intensity from 0 to 10 right now.`, `Ponle una nota de 0 a 10 a la intensidad ahora.`],
    [`Respire fundo. A vontade é uma sensação, não uma ordem.`, `Breathe deeply. A craving is a feeling, not an order.`, `Respira hondo. Las ganas son una sensación, no una orden.`],
    [`Você está surfando. A onda está no pico ou já começou a descer?`, `You're surfing. Is the wave at its peak or already going down?`, `Estás surfeando. ¿La ola está en su pico o ya empezó a bajar?`],
    [`Mais 5 minutos. Repare: ela já mudou desde o começo?`, `5 more minutes. Notice: has it changed since the start?`, `5 minutos más. Fíjate: ¿ya cambió desde el principio?`],
    [`Quase lá. Cada onda que você surfa deixa a próxima menor.`, `Almost there. Every wave you surf makes the next one smaller.`, `Casi. Cada ola que surfeas hace más pequeña la siguiente.`],
    [`Último minuto. Você está ensinando seu cérebro que consegue.`, `Last minute. You're teaching your brain that you can do it.`, `Último minuto. Le estás enseñando a tu cerebro que puedes.`],
    [`15 minutos. Você surfou a onda inteira. 🏄`, `15 minutes. You surfed the whole wave. 🏄`, `15 minutos. Surfeaste la ola entera. 🏄`],
    [`A vontade passou ✓`, `The craving passed ✓`, `Las ganas pasaron ✓`], [`Onda vencida 🌊💪`, `Wave beaten 🌊💪`, `Ola vencida 🌊💪`],
    [`Venci surfando a fissura no SOS`, `Beat it by surfing the craving in SOS`, `Vencí surfeando el antojo en SOS`],
    [`coisas que você consegue VER`, `things you can SEE`, `cosas que puedes VER`],
    [`Olhe ao redor e diga em voz baixa o nome de cada uma.`, `Look around and quietly name each one.`, `Mira alrededor y di en voz baja el nombre de cada una.`],
    [`coisas que você consegue TOCAR`, `things you can TOUCH`, `cosas que puedes TOCAR`],
    [`Sinta a textura: a roupa, a mesa, o chão sob os pés.`, `Feel the texture: your clothes, the table, the floor under your feet.`, `Siente la textura: la ropa, la mesa, el suelo bajo tus pies.`],
    [`coisas que você consegue OUVIR`, `things you can HEAR`, `cosas que puedes OÍR`],
    [`Carros, vento, sua respiração, um ventilador...`, `Cars, wind, your breathing, a fan...`, `Coches, viento, tu respiración, un ventilador...`],
    [`coisas que você consegue CHEIRAR`, `things you can SMELL`, `cosas que puedes OLER`],
    [`Se não sentir nada, lembre de dois cheiros que você gosta.`, `If you can't smell anything, recall two scents you like.`, `Si no hueles nada, recuerda dos olores que te gusten.`],
    [`coisa que você consegue SENTIR O GOSTO`, `thing you can TASTE`, `cosa que puedes SABOREAR`],
    [`Ou diga uma coisa boa sobre você.`, `Or say one good thing about yourself.`, `O di algo bueno sobre ti.`],
    [`Você está aqui, agora, no controle. A vontade perdeu força.`, `You're here, now, in control. The craving has lost its strength.`, `Estás aquí, ahora, en control. Las ganas perdieron fuerza.`],
    [`Próximo`, `Next`, `Siguiente`],
    [`Use seus sentidos para sair do piloto automático.`, `Use your senses to get off autopilot.`, `Usa tus sentidos para salir del piloto automático.`],
    [`💚 Meus porquês`, `💚 My reasons`, `💚 Mis porqués`],
    [`Você ainda não escreveu seus motivos. Vá em`, `You haven't written your reasons yet. Go to`, `Aún no escribiste tus motivos. Ve a`],
    [`Início → Meus porquês`, `Home → My reasons`, `Inicio → Mis porqués`],
    [`e escreva pelo menos 3, e monte o seu`, `and write at least 3, and build your`, `y escribe al menos 3, y arma tu`],
    [`Mapa dos Sonhos`, `Dream Map`, `Mapa de Sueños`],
    [`com fotos. Eles são sua âncora nos momentos difíceis.`, `with photos. They're your anchor in hard moments.`, `con fotos. Son tu ancla en los momentos difíciles.`],
    [`E lembre: você já está há`, `And remember: you've been free for`, `Y recuerda: ya llevas`],
    [`livre. Vale a pena jogar isso fora por alguns minutos?`, `. Is it worth throwing that away for a few minutes?`, `libre. ¿Vale la pena tirarlo por unos minutos?`],
    [`📖 Palavra de força`, `📖 Words of strength`, `📖 Palabra de fuerza`],
    [`🙏 Uma oração para agora`, `🙏 A prayer for right now`, `🙏 Una oración para ahora`],
    [`Senhor, neste momento eu sinto a vontade, mas escolho buscar a Ti. Dá-me força para atravessar esta onda, paz para o meu coração e sabedoria para fazer a escolha certa. Eu não estou sozinho. Amém.`, `Lord, right now I feel the craving, but I choose to seek You. Give me strength to get through this wave, peace for my heart and wisdom to make the right choice. I am not alone. Amen.`, `Señor, en este momento siento las ganas, pero elijo buscarte. Dame fuerza para atravesar esta ola, paz para mi corazón y sabiduría para tomar la decisión correcta. No estoy solo. Amén.`],
    [`Outros versículos`, `Other verses`, `Otros versículos`], [`Amém 🙏`, `Amen 🙏`, `Amén 🙏`],
    [`🎬 Rode o filme até o fim`, `🎬 Play the tape forward`, `🎬 Mira la película hasta el final`],
    [`A fissura só mostra os primeiros 5 minutos do filme — a parte boa. Escreva o resto:`, `A craving only shows the first 5 minutes of the movie — the good part. Write the rest:`, `El antojo solo muestra los primeros 5 minutos de la película — la parte buena. Escribe el resto:`],
    [`1 hora depois de ceder, como eu me sinto?`, `1 hour after giving in, how do I feel?`, `1 hora después de ceder, ¿cómo me siento?`],
    [`Culpa, frustração, cansaço...`, `Guilt, frustration, exhaustion...`, `Culpa, frustración, cansancio...`],
    [`Amanhã de manhã, o que eu vou pensar?`, `Tomorrow morning, what will I think?`, `Mañana por la mañana, ¿qué voy a pensar?`],
    [`E se eu NÃO ceder? Como vou me sentir amanhã?`, `And if I DON'T give in? How will I feel tomorrow?`, `¿Y si NO cedo? ¿Cómo me sentiré mañana?`],
    [`Orgulho, leveza, mais um dia no contador...`, `Pride, lightness, one more day on the counter...`, `Orgullo, ligereza, un día más en el contador...`],
    [`Salvar no diário`, `Save to journal`, `Guardar en el diario`], [`Salvo no diário`, `Saved to journal`, `Guardado en el diario`],
    [`Fome (Hungry)`, `Hungry`, `Hambre (Hungry)`], [`Raiva (Angry)`, `Angry`, `Ira (Angry)`], [`Solidão (Lonely)`, `Lonely`, `Soledad (Lonely)`], [`Cansaço (Tired)`, `Tired`, `Cansancio (Tired)`],
    [`Coma algo nutritivo e beba água. Fome baixa a força de vontade.`, `Eat something nourishing and drink water. Hunger lowers willpower.`, `Come algo nutritivo y bebe agua. El hambre baja la fuerza de voluntad.`],
    [`Escreva o que te irritou, caminhe, ou faça exercício para descarregar.`, `Write down what upset you, take a walk, or exercise to let it out.`, `Escribe lo que te molestó, camina o haz ejercicio para descargar.`],
    [`Mande mensagem ou ligue para alguém. Conexão é antídoto do vício.`, `Text or call someone. Connection is the antidote to addiction.`, `Escribe o llama a alguien. La conexión es el antídoto del vicio.`],
    [`Descanse, cochile 20 min, ou vá dormir mais cedo hoje.`, `Rest, take a 20-minute nap, or go to bed earlier tonight.`, `Descansa, duerme una siesta de 20 min o acuéstate más temprano hoy.`],
    [`🛑 HALT`, `🛑 HALT`, `🛑 HALT`],
    [`Muitas fissuras são, na verdade, uma necessidade básica disfarçada. Qual destas você está sentindo?`, `Many cravings are really a basic need in disguise. Which of these are you feeling?`, `Muchos antojos son, en realidad, una necesidad básica disfrazada. ¿Cuál de estas sientes?`],
    [`🎲 Faça isso agora`, `🎲 Do this now`, `🎲 Haz esto ahora`],
    [`Mudar de ambiente ou de atividade quebra o ciclo gatilho → ação.`, `Changing your surroundings or activity breaks the trigger → action loop.`, `Cambiar de ambiente o de actividad rompe el ciclo detonante → acción.`],
    [`Outra 🎲`, `Another 🎲`, `Otra 🎲`], [`Vou fazer!`, `I'll do it!`, `¡Lo haré!`],

    // Afirmações (tela)
    [`✨ AFIRMAÇÃO DO DIA`, `✨ AFFIRMATION OF THE DAY`, `✨ AFIRMACIÓN DEL DÍA`], [`Toque para ver mais`, `Tap to see more`, `Toca para ver más`],
    [`✨ Todas`, `✨ All`, `✨ Todas`], [`📖 Bíblia`, `📖 Bible`, `📖 Biblia`],
    [`Anterior`, `Previous`, `Anterior`], [`Favoritar`, `Favorite`, `Favorita`], [`Ouvir`, `Listen`, `Escuchar`], [`Compartilhar`, `Share`, `Compartir`],
    [`Escrever a minha`, `Write my own`, `Escribir la mía`],
    [`Toque no coração das afirmações que mais tocam você e elas aparecem aqui.`, `Tap the heart on the affirmations that move you most and they'll show up here.`, `Toca el corazón de las afirmaciones que más te llegan y aparecerán aquí.`],
    [`Escreva afirmações com as suas palavras. Elas também entram nos lembretes.`, `Write affirmations in your own words. They're included in reminders too.`, `Escribe afirmaciones con tus palabras. También entran en los recordatorios.`],
    [`✍️ Escrever uma afirmação`, `✍️ Write an affirmation`, `✍️ Escribir una afirmación`],
    [`Salva nas favoritas ❤️`, `Saved to favorites ❤️`, `Guardada en favoritas ❤️`],
    [`Seu aparelho não suporta leitura em voz alta`, `Your device doesn't support reading aloud`, `Tu dispositivo no admite lectura en voz alta`],
    [`Copiada`, `Copied`, `Copiada`], [`✍️ Minha afirmação`, `✍️ My affirmation`, `✍️ Mi afirmación`],
    [`Escreva no presente e na primeira pessoa. Ex.: “Eu sou um pai presente e saudável.”`, `Write in the present tense and first person. E.g.: “I am a present, healthy parent.”`, `Escribe en presente y en primera persona. Ej.: “Soy un padre presente y sano.”`],
    [`Eu sou...`, `I am...`, `Soy...`], [`Afirmação salva ✨`, `Affirmation saved ✨`, `Afirmación guardada ✨`],
    [`⚙️ Afirmações`, `⚙️ Affirmations`, `⚙️ Afirmaciones`], [`Categorias`, `Categories`, `Categorías`],
    [`🔔 Lembretes por dia`, `🔔 Reminders per day`, `🔔 Recordatorios por día`], [`Das`, `From`, `Desde`], [`Até`, `Until`, `Hasta`],
    [`Você recebe afirmações das suas categorias, espalhadas nesse horário.`, `You'll get affirmations from your categories, spread across these hours.`, `Recibirás afirmaciones de tus categorías, repartidas en este horario.`],
    [`Os lembretes com notificação funcionam no app do iPhone.`, `Notification reminders work in the iPhone app.`, `Los recordatorios con notificación funcionan en la app del iPhone.`],
    [`Minhas afirmações`, `My affirmations`, `Mis afirmaciones`], [`Deixe pelo menos uma`, `Keep at least one`, `Deja al menos una`],
    [`Ative as notificações do Livre nos Ajustes do iPhone`, `Turn on Livre notifications in iPhone Settings`, `Activa las notificaciones de Livre en los Ajustes del iPhone`],
    [`Lembretes ativados 🔔`, `Reminders on 🔔`, `Recordatorios activados 🔔`],

    // Fotos e sonhos
    [`Trocar foto`, `Change photo`, `Cambiar foto`], [`Adicionar foto`, `Add photo`, `Añadir foto`],
    [`Não consegui abrir essa foto`, `Couldn't open that photo`, `No pude abrir esa foto`],
    [`Viagem`, `Travel`, `Viajes`], [`Carreira`, `Career`, `Carrera`], [`Finanças`, `Finances`, `Finanzas`], [`Casa`, `Home`, `Casa`],
    [`Fé`, `Faith`, `Fe`], [`Estudos`, `Studies`, `Estudios`],
    [`Novo sonho`, `New dream`, `Nuevo sueño`],
    [`“Eu sei os planos que tenho para vós… planos de paz, para vos dar esperança e um futuro.”`, `“For I know the thoughts that I think toward you… thoughts of peace, to give you hope and a future.”`, `“Yo sé los pensamientos que tengo acerca de vosotros… pensamientos de paz, para daros esperanza y un futuro.”`],
    [`Jeremias 29:11`, `Jeremiah 29:11`, `Jeremías 29:11`],
    [`💰 Você já economizou`, `💰 You've already saved`, `💰 Ya ahorraste`], [`para os seus sonhos`, `for your dreams`, `para tus sueños`],
    [`Por quem eu venço`, `Who I win for`, `Por quién venzo`], [`Meus sonhos`, `My dreams`, `Mis sueños`], [`✓ Realizado`, `✓ Achieved`, `✓ Logrado`],
    [`Para onde você está indo?`, `Where are you headed?`, `¿Hacia dónde vas?`],
    [`Coloque aqui os sonhos que a sua liberdade vai tornar possíveis, com fotos que te inspiram.`, `Add the dreams your freedom will make possible, with photos that inspire you.`, `Pon aquí los sueños que tu libertad hará posibles, con fotos que te inspiren.`],
    [`Viajar com a família`, `Travel with my family`, `Viajar con la familia`], [`Ter saúde para correr 10 km`, `Be healthy enough to run 10 km`, `Tener salud para correr 10 km`],
    [`Comprar minha casa`, `Buy my own home`, `Comprar mi casa`], [`Abrir meu negócio`, `Start my business`, `Abrir mi negocio`],
    [`Ser um pai/mãe presente`, `Be a present parent`, `Ser un padre/madre presente`], [`＋ Adicionar sonho`, `＋ Add a dream`, `＋ Añadir sueño`],
    [`Editar sonho`, `Edit dream`, `Editar sueño`], [`Qual é o sonho?`, `What's the dream?`, `¿Cuál es el sueño?`],
    [`Ex.: Viajar com a minha família`, `E.g.: Travel with my family`, `Ej.: Viajar con mi familia`], [`Área da vida`, `Area of life`, `Área de la vida`],
    [`Por que isso importa para você?`, `Why does this matter to you?`, `¿Por qué te importa?`],
    [`Como vai ser a sua vida quando isso acontecer?`, `What will your life be like when it happens?`, `¿Cómo será tu vida cuando esto pase?`],
    [`Quanto custa? (opcional, R$)`, `How much does it cost? (optional, $)`, `¿Cuánto cuesta? (opcional, €)`], [`Ex.: 5000`, `E.g.: 5000`, `Ej.: 5000`],
    [`Se você colocar um valor, o app mostra quanto da sua economia já cobre esse sonho.`, `If you add an amount, the app shows how much of it your savings already cover.`, `Si pones un valor, la app muestra cuánto de tu ahorro ya cubre este sueño.`],
    [`Primeiros passos (um por linha, opcional)`, `First steps (one per line, optional)`, `Primeros pasos (uno por línea, opcional)`],
    [`Pesquisar destinos\nGuardar R$ 200 por mês\nMarcar a data`, `Research destinations\nSave $200 a month\nPick the date`, `Buscar destinos\nAhorrar 200 € al mes\nFijar la fecha`],
    [`Adicionar ao mapa`, `Add to map`, `Añadir al mapa`], [`Excluir sonho`, `Delete dream`, `Eliminar sueño`],
    [`Escreva o seu sonho`, `Write your dream`, `Escribe tu sueño`], [`Sonho atualizado`, `Dream updated`, `Sueño actualizado`],
    [`Sonho adicionado 🌠`, `Dream added 🌠`, `Sueño añadido 🌠`], [`Excluir este sonho do seu mapa?`, `Delete this dream from your map?`, `¿Eliminar este sueño de tu mapa?`],
    [`Sua economia já cobre este sonho inteiro! 🎉`, `Your savings already cover this whole dream! 🎉`, `¡Tu ahorro ya cubre este sueño entero! 🎉`],
    [`Cada dia livre te aproxima deste sonho.`, `Every free day brings you closer to this dream.`, `Cada día libre te acerca a este sueño.`],
    [`Quebre o sonho em passos pequenos.`, `Break the dream into small steps.`, `Divide el sueño en pasos pequeños.`],
    [`✏️ Editar`, `✏️ Edit`, `✏️ Editar`], [`↺ Ainda não`, `↺ Not yet`, `↺ Todavía no`], [`🏆 Realizei!`, `🏆 I did it!`, `🏆 ¡Lo logré!`],
    [`Sonho realizado! Que orgulho 🏆`, `Dream achieved! So proud 🏆`, `¡Sueño logrado! Qué orgullo 🏆`],
    [`Por quem você vence?`, `Who do you win for?`, `¿Por quién vences?`],
    [`Filhos, pais, cônjuge, amigos… ou você mesmo no futuro. Olhe para essas fotos quando a vontade vier.`, `Kids, parents, partner, friends… or your future self. Look at these photos when a craving comes.`, `Hijos, padres, pareja, amigos… o tu yo del futuro. Mira estas fotos cuando lleguen las ganas.`],
    [`Ex.: Minha filha Ana`, `E.g.: My daughter Ana`, `Ej.: Mi hija Ana`],
    [`Por que essa pessoa te motiva? (opcional)`, `Why does this person motivate you? (optional)`, `¿Por qué te motiva esta persona? (opcional)`],
    [`Quero estar presente em cada fase da vida dela...`, `I want to be there for every stage of her life...`, `Quiero estar presente en cada etapa de su vida...`],
    [`Escreva um nome`, `Write a name`, `Escribe un nombre`], [`Remover esta pessoa do mapa?`, `Remove this person from the map?`, `¿Quitar a esta persona del mapa?`],

    // Coach
    [`O coach com IA precisa de um iPhone com Apple Intelligence (iPhone 15 Pro ou mais novo).`, `The AI coach needs an iPhone with Apple Intelligence (iPhone 15 Pro or newer).`, `El coach con IA necesita un iPhone con Apple Intelligence (iPhone 15 Pro o posterior).`],
    [`Ative a Apple Intelligence em Ajustes → Apple Intelligence e Siri para usar o coach.`, `Turn on Apple Intelligence in Settings → Apple Intelligence & Siri to use the coach.`, `Activa Apple Intelligence en Ajustes → Apple Intelligence y Siri para usar el coach.`],
    [`A IA do iPhone ainda está sendo baixada. Deixe o iPhone no Wi-Fi e carregando, e tente mais tarde.`, `The iPhone's AI is still downloading. Keep your iPhone on Wi-Fi and charging, and try later.`, `La IA del iPhone aún se está descargando. Deja el iPhone con Wi-Fi y cargando, e inténtalo más tarde.`],
    [`O coach com IA precisa do iOS 26 ou mais novo.`, `The AI coach needs iOS 26 or newer.`, `El coach con IA necesita iOS 26 o posterior.`],
    [`A IA do iPhone não está disponível agora.`, `The iPhone's AI isn't available right now.`, `La IA del iPhone no está disponible ahora.`],
    [`Estou com vontade agora`, `I'm having a craving now`, `Tengo ganas ahora`], [`Analise meus gatilhos`, `Analyze my triggers`, `Analiza mis detonantes`],
    [`Plano para hoje`, `Plan for today`, `Plan para hoy`], [`Tive uma recaída`, `I relapsed`, `Tuve una recaída`],
    [`Uma palavra de fé`, `A word of faith`, `Una palabra de fe`],
    [`Estou com vontade de voltar ao hábito que quero deixar. Me ajude a passar por este momento.`, `I feel like going back to the habit I want to quit. Help me get through this moment.`, `Tengo ganas de volver al hábito que quiero dejar. Ayúdame a pasar este momento.`],
    [`Analise os meus dados: quais são os meus principais gatilhos e horários de risco? Sugira um plano simples para cada um.`, `Look at my data: what are my main triggers and risky times? Suggest a simple plan for each.`, `Analiza mis datos: ¿cuáles son mis principales detonantes y horarios de riesgo? Sugiere un plan sencillo para cada uno.`],
    [`Me ajude a montar um plano simples para hoje, para eu não ceder e ainda avançar nos meus sonhos.`, `Help me make a simple plan for today so I don't give in and still move toward my dreams.`, `Ayúdame a armar un plan sencillo para hoy, para no ceder y avanzar en mis sueños.`],
    [`Eu voltei ao hábito que quero deixar. Me ajude a entender o que aconteceu e a recomeçar sem culpa.`, `I went back to the habit I want to quit. Help me understand what happened and start over without guilt.`, `Volví al hábito que quiero dejar. Ayúdame a entender qué pasó y a empezar de nuevo sin culpa.`],
    [`Preciso de uma palavra de fé e esperança para hoje.`, `I need a word of faith and hope for today.`, `Necesito una palabra de fe y esperanza para hoy.`],
    [`Me ajude a dar o próximo passo em um dos meus sonhos.`, `Help me take the next step on one of my dreams.`, `Ayúdame a dar el siguiente paso en uno de mis sueños.`],
    [`🤖 Conversar com o Coach agora`, `🤖 Talk to the Coach now`, `🤖 Hablar con el Coach ahora`],
    [`Analisar meus gatilhos com IA`, `Analyze my triggers with AI`, `Analizar mis detonantes con IA`],
    [`O coach lê suas fissuras e seu diário e monta um plano. Tudo fica no seu aparelho.`, `The coach reads your cravings and journal and builds a plan. Everything stays on your device.`, `El coach lee tus antojos y tu diario y arma un plan. Todo queda en tu dispositivo.`],
    [`Coach Livre`, `Livre Coach`, `Coach Livre`], [`🤖 Coach Livre`, `🤖 Livre Coach`, `🤖 Coach Livre`],
    [`Converse sobre vontades, gatilhos, sonhos e fé. A IA roda no seu aparelho, de forma privada.`, `Talk about cravings, triggers, dreams and faith. The AI runs privately on your device.`, `Habla de ganas, detonantes, sueños y fe. La IA funciona en tu dispositivo, de forma privada.`],
    [`IA indisponível`, `AI unavailable`, `IA no disponible`],
    [`Começar uma conversa nova? A conversa atual será apagada.`, `Start a new chat? The current chat will be deleted.`, `¿Empezar una conversación nueva? La actual se borrará.`],
    [`Oi! Eu sou o seu coach. Estou aqui para te ajudar com as vontades, entender seus gatilhos, planejar seus sonhos e te dar força, a qualquer hora. Sobre o que você quer conversar?`, `Hi! I'm your coach. I'm here to help with cravings, understand your triggers, plan your dreams and give you strength, any time. What would you like to talk about?`, `¡Hola! Soy tu coach. Estoy aquí para ayudarte con las ganas, entender tus detonantes, planear tus sueños y darte fuerza, a cualquier hora. ¿De qué quieres hablar?`],
    [`O coach é uma IA e pode errar. Não substitui ajuda profissional. Em crise, ligue 188 (CVV).`, `The coach is an AI and can make mistakes. It doesn't replace professional help. In a crisis, contact your local emergency or crisis line (188 CVV in Brazil).`, `El coach es una IA y puede equivocarse. No sustituye la ayuda profesional. En crisis, llama a emergencias o a una línea de crisis local (188 CVV en Brasil).`],
    [`Não consegui responder agora. Tente de novo.`, `I couldn't answer right now. Try again.`, `No pude responder ahora. Inténtalo de nuevo.`],
    [`IA no seu aparelho · conversas privadas`, `AI on your device · private chats`, `IA en tu dispositivo · conversaciones privadas`],
    [`Escreva para o seu coach...`, `Write to your coach...`, `Escribe a tu coach...`],

    // Técnicas (tela)
    [`Ferramentas usadas em terapia e grupos de recuperação para contornar a vontade.`, `Tools used in therapy and recovery groups to get past cravings.`, `Herramientas usadas en terapia y grupos de recuperación para superar las ganas.`],
    [`Este app não substitui acompanhamento médico ou psicológico.`, `This app does not replace medical or psychological care.`, `Esta app no sustituye el acompañamiento médico o psicológico.`],

    // Diário
    [`Como você está hoje?`, `How are you today?`, `¿Cómo estás hoy?`],
    [`Escreva livremente: como foi o dia, o que te ajudou, o que foi difícil...`, `Write freely: how the day went, what helped, what was hard...`, `Escribe libremente: cómo fue el día, qué te ayudó, qué fue difícil...`],
    [`Histórico`, `History`, `Historial`], [`💪 Resistiu`, `💪 Resisted`, `💪 Resistió`], [`Cedeu / em andamento`, `Gave in / ongoing`, `Cedió / en curso`],
    [`Nada por aqui ainda. Suas anotações, fissuras e recaídas aparecem neste histórico.`, `Nothing here yet. Your notes, cravings and relapses will show up in this history.`, `Nada por aquí todavía. Tus notas, antojos y recaídas aparecen en este historial.`],
    [`Anotado 📓`, `Saved 📓`, `Anotado 📓`], [`Apagar esta anotação?`, `Delete this note?`, `¿Borrar esta nota?`], [`Apagar este registro?`, `Delete this entry?`, `¿Borrar este registro?`],

    // Progresso
    [`Adicione um vício na tela inicial para ver seu progresso.`, `Add a habit on the home screen to see your progress.`, `Añade un vicio en la pantalla de inicio para ver tu progreso.`],
    [`sequência atual`, `current streak`, `racha actual`], [`maior sequência`, `best streak`, `mejor racha`], [`fissuras vencidas`, `cravings beaten`, `antojos vencidos`],
    [`recaídas`, `relapses`, `recaídas`], [`compromissos diários`, `daily pledges`, `compromisos diarios`], [`economia na sequência`, `saved this streak`, `ahorro en la racha`],
    [`Fissuras nos últimos 14 dias`, `Cravings in the last 14 days`, `Antojos en los últimos 14 días`],
    [`Com o tempo, as barras tendem a diminuir. Esse é o seu cérebro se recuperando.`, `Over time, the bars tend to shrink. That's your brain recovering.`, `Con el tiempo, las barras tienden a bajar. Es tu cerebro recuperándose.`],
    [`Seus maiores gatilhos`, `Your top triggers`, `Tus mayores detonantes`],
    [`Registre suas fissuras para descobrir seus padrões.`, `Log your cravings to discover your patterns.`, `Registra tus antojos para descubrir tus patrones.`],
    [`Histórico de sequências`, `Streak history`, `Historial de rachas`],
    [`Nenhuma recaída registrada. Continue assim! 💚`, `No relapses logged. Keep it up! 💚`, `Ninguna recaída registrada. ¡Sigue así! 💚`],
    [`Seus dados`, `Your data`, `Tus datos`],
    [`Tudo fica salvo só neste aparelho, sem conta e sem internet. Faça backup de vez em quando.`, `Everything is saved only on this device, with no account and no internet. Make a backup now and then.`, `Todo se guarda solo en este dispositivo, sin cuenta y sin internet. Haz una copia de vez en cuando.`],
    [`⬇️ Exportar backup`, `⬇️ Export backup`, `⬇️ Exportar copia`], [`⬆️ Importar`, `⬆️ Import`, `⬆️ Importar`],
    [`Apagar todos os dados`, `Delete all data`, `Borrar todos los datos`],
    [`Substituir os dados atuais pelo backup?`, `Replace current data with the backup?`, `¿Reemplazar los datos actuales por la copia?`],
    [`Backup restaurado`, `Backup restored`, `Copia restaurada`], [`Arquivo inválido`, `Invalid file`, `Archivo no válido`],
    [`Apagar TODOS os dados do app? Isso não pode ser desfeito.`, `Delete ALL app data? This can't be undone.`, `¿Borrar TODOS los datos de la app? No se puede deshacer.`],
    [`Todos os dados foram apagados`, `All data has been deleted`, `Se borraron todos los datos`],
    [`Não foi possível salvar`, `Couldn't save`, `No se pudo guardar`],

    // Preferências (novas)
    [`Preferências`, `Preferences`, `Preferencias`], [`Idioma`, `Language`, `Idioma`], [`Aparência`, `Appearance`, `Apariencia`],
    [`Sistema`, `System`, `Sistema`], [`Claro`, `Light`, `Claro`], [`Escuro`, `Dark`, `Oscuro`],
    [`Política de Privacidade`, `Privacy Policy`, `Política de Privacidad`], [`Termos de Uso`, `Terms of Use`, `Términos de Uso`], [`Suporte`, `Support`, `Soporte`],
  ];

  /* ---------- Versículos: [texto pt, ref pt, texto en, ref en, texto es, ref es] ---------- */
  const V = [
    [`Se, pois, o Filho vos libertar, verdadeiramente sereis livres.`, `João 8:36`, `If the Son therefore shall make you free, ye shall be free indeed.`, `John 8:36`, `Así que, si el Hijo os libertare, seréis verdaderamente libres.`, `Juan 8:36`],
    [`Posso todas as coisas naquele que me fortalece.`, `Filipenses 4:13`, `I can do all things through Christ which strengtheneth me.`, `Philippians 4:13`, `Todo lo puedo en Cristo que me fortalece.`, `Filipenses 4:13`],
    [`Não veio sobre vós tentação, senão humana; mas fiel é Deus, que vos não deixará tentar acima do que podeis; antes, com a tentação dará também o escape.`, `1 Coríntios 10:13`, `There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape.`, `1 Corinthians 10:13`, `No os ha tomado tentación, sino humana; mas fiel es Dios, que no os dejará ser tentados más de lo que podéis llevar; antes dará también juntamente con la tentación la salida.`, `1 Corintios 10:13`],
    [`Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço e te ajudo.`, `Isaías 41:10`, `Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee.`, `Isaiah 41:10`, `No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo; siempre te ayudaré.`, `Isaías 41:10`],
    [`Se alguém está em Cristo, nova criatura é: as coisas velhas já passaram; eis que tudo se fez novo.`, `2 Coríntios 5:17`, `If any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.`, `2 Corinthians 5:17`, `Si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas.`, `2 Corintios 5:17`],
    [`As misericórdias do Senhor não têm fim; renovam-se cada manhã.`, `Lamentações 3:22-23`, `His compassions fail not. They are new every morning.`, `Lamentations 3:22-23`, `Nunca decayeron sus misericordias. Nuevas son cada mañana.`, `Lamentaciones 3:22-23`],
    [`Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.`, `Mateus 11:28`, `Come unto me, all ye that labour and are heavy laden, and I will give you rest.`, `Matthew 11:28`, `Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.`, `Mateo 11:28`],
    [`Sujeitai-vos, pois, a Deus; resisti ao diabo, e ele fugirá de vós.`, `Tiago 4:7`, `Submit yourselves therefore to God. Resist the devil, and he will flee from you.`, `James 4:7`, `Someteos pues a Dios; resistid al diablo, y de vosotros huirá.`, `Santiago 4:7`],
    [`Deus não nos deu o espírito de temor, mas de fortaleza, de amor e de moderação.`, `2 Timóteo 1:7`, `God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.`, `2 Timothy 1:7`, `No nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.`, `2 Timoteo 1:7`],
    [`O Senhor é o meu pastor; nada me faltará.`, `Salmos 23:1`, `The Lord is my shepherd; I shall not want.`, `Psalm 23:1`, `El Señor es mi pastor; nada me faltará.`, `Salmos 23:1`],
    [`Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.`, `Salmos 46:1`, `God is our refuge and strength, a very present help in trouble.`, `Psalm 46:1`, `Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.`, `Salmos 46:1`],
    [`Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.`, `1 Pedro 5:7`, `Casting all your care upon him; for he careth for you.`, `1 Peter 5:7`, `Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.`, `1 Pedro 5:7`],
    [`Os que esperam no Senhor renovarão as suas forças; subirão com asas como águias.`, `Isaías 40:31`, `They that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles.`, `Isaiah 40:31`, `Los que esperan al Señor tendrán nuevas fuerzas; levantarán las alas como águilas.`, `Isaías 40:31`],
    [`Esquecendo-me das coisas que atrás ficam, e avançando para as que estão diante de mim, prossigo para o alvo.`, `Filipenses 3:13-14`, `Forgetting those things which are behind, and reaching forth unto those things which are before, I press toward the mark.`, `Philippians 3:13-14`, `Olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, prosigo al blanco.`, `Filipenses 3:13-14`],
    [`Sete vezes cairá o justo, e se levantará.`, `Provérbios 24:16`, `A just man falleth seven times, and riseth up again.`, `Proverbs 24:16`, `Siete veces cae el justo, y vuelve a levantarse.`, `Proverbios 24:16`],
    [`Vigiai e orai, para que não entreis em tentação.`, `Mateus 26:41`, `Watch and pray, that ye enter not into temptation.`, `Matthew 26:41`, `Velad y orad, para que no entréis en tentación.`, `Mateo 26:41`],
    [`Para a liberdade Cristo nos libertou; permanecei, pois, firmes.`, `Gálatas 5:1`, `Stand fast therefore in the liberty wherewith Christ hath made us free.`, `Galatians 5:1`, `Estad, pues, firmes en la libertad con que Cristo nos hizo libres.`, `Gálatas 5:1`],
    [`Todas as coisas me são lícitas, mas eu não me deixarei dominar por nenhuma.`, `1 Coríntios 6:12`, `All things are lawful unto me, but I will not be brought under the power of any.`, `1 Corinthians 6:12`, `Todas las cosas me son lícitas, mas yo no me meteré debajo de potestad de nada.`, `1 Corintios 6:12`],
    [`Não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento.`, `Romanos 12:2`, `Be not conformed to this world: but be ye transformed by the renewing of your mind.`, `Romans 12:2`, `No os conforméis a este siglo; mas reformaos por la renovación de vuestro entendimiento.`, `Romanos 12:2`],
    [`A paz de Deus, que excede todo o entendimento, guardará o vosso coração.`, `Filipenses 4:7`, `The peace of God, which passeth all understanding, shall keep your hearts.`, `Philippians 4:7`, `La paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones.`, `Filipenses 4:7`],
    [`Eu sei os planos que tenho para vós, diz o Senhor; planos de paz, para vos dar esperança e um futuro.`, `Jeremias 29:11`, `I know the thoughts that I think toward you, saith the Lord, thoughts of peace, to give you hope and a future.`, `Jeremiah 29:11`, `Yo sé los pensamientos que tengo acerca de vosotros, dice el Señor, pensamientos de paz, para daros esperanza y un futuro.`, `Jeremías 29:11`],
    [`Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.`, `Salmos 37:5`, `Commit thy way unto the Lord; trust also in him; and he shall bring it to pass.`, `Psalm 37:5`, `Encomienda al Señor tu camino, y espera en él; y él hará.`, `Salmos 37:5`],
    [`Deleita-te no Senhor, e ele satisfará os desejos do teu coração.`, `Salmos 37:4`, `Delight thyself also in the Lord; and he shall give thee the desires of thine heart.`, `Psalm 37:4`, `Deléitate asimismo en el Señor, y él te dará las peticiones de tu corazón.`, `Salmos 37:4`],
    [`O choro pode durar uma noite, mas a alegria vem pela manhã.`, `Salmos 30:5`, `Weeping may endure for a night, but joy cometh in the morning.`, `Psalm 30:5`, `Por la noche durará el lloro, y a la mañana vendrá la alegría.`, `Salmos 30:5`],
    [`Sê forte e corajoso; não temas, porque o Senhor teu Deus é contigo por onde quer que andares.`, `Josué 1:9`, `Be strong and of a good courage; be not afraid: for the Lord thy God is with thee whithersoever thou goest.`, `Joshua 1:9`, `Esfuérzate y sé valiente; no temas, porque el Señor tu Dios será contigo en dondequiera que fueres.`, `Josué 1:9`],
    [`A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza.`, `2 Coríntios 12:9`, `My grace is sufficient for thee: for my strength is made perfect in weakness.`, `2 Corinthians 12:9`, `Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona.`, `2 Corintios 12:9`],
    [`Aquele que começou a boa obra em vós há de completá-la.`, `Filipenses 1:6`, `He which hath begun a good work in you will perform it.`, `Philippians 1:6`, `El que comenzó en vosotros la buena obra, la perfeccionará.`, `Filipenses 1:6`],
    [`O Senhor está perto dos que têm o coração quebrantado.`, `Salmos 34:18`, `The Lord is nigh unto them that are of a broken heart.`, `Psalm 34:18`, `Cercano está el Señor a los quebrantados de corazón.`, `Salmos 34:18`],
  ];

  /* ---------- Técnicas (blocos com HTML) ---------- */
  window.I18N_TECHS = {
    en: [
      ['🌊', 'Urge surfing', 'Watch the craving without obeying it.', `<p>A mindfulness-based relapse prevention technique. A craving is like a wave: it rises, peaks and falls — usually in under 30 minutes.</p><ol><li>Stop and notice: “I'm having a craving.”</li><li>Find where it shows up in your body.</li><li>Breathe and watch the feeling change, without judging it.</li><li>Rate it 0–10 every minute and notice it drop.</li></ol><p>The more waves you surf without giving in, the weaker they get.</p>`],
      ['⏳', 'The 15-minute rule', 'Delay the decision, don\u2019t forbid it.', `<p>When a craving comes, say: “I can decide in 15 minutes.” Set a timer and do something else. Most of the time, when the time is up, the craving is gone. If not, delay another 15.</p>`],
      ['🗺️', 'Map your triggers', 'Know what sets off the craving.', `<p>Every habit follows a loop: <b>trigger → routine → reward</b>. Log each craving in the app (“Log a craving” button) and, after a week or two, check the Progress tab to see which triggers show up most.</p><ul><li><b>Places</b>: avoid them or change your routine there.</li><li><b>Times</b>: plan another activity for that moment.</li><li><b>Emotions</b>: create an alternative response (breathe, walk, call someone).</li><li><b>People</b>: talk to them or reduce contact at first.</li></ul>`],
      ['🔁', 'Swap the routine', 'Keep the trigger, change the action.', `<p>It's easier to swap a habit than to simply erase it. Decide ahead of time: “when I feel <i>X</i>, I'll do <i>Y</i>.”</p><ul><li>Cigarette after coffee → 10 deep breaths or gum.</li><li>Phone in bed → a book on the nightstand, phone out of the bedroom.</li><li>Drink after work → shower + tea or sparkling water.</li></ul>`],
      ['🚧', 'Add friction', 'Make the habit harder to reach.', `<p>The more steps between you and the habit, the more time your rational mind has to act.</p><ul><li>Throw away your stash at home.</li><li>Use site and app blockers, with the password kept by someone else.</li><li>Delete contacts and shortcuts tied to the habit.</li><li>Don't carry cash or cards in risky situations.</li></ul>`],
      ['🛑', 'HALT', 'Hungry, Angry, Lonely, Tired.', `<p>Before giving in, ask: am I <b>H</b>ungry, <b>A</b>ngry, <b>L</b>onely or <b>T</b>ired? These four states knock down self-control. Meeting the real need often makes the craving disappear.</p>`],
      ['🎬', 'Play the tape forward', 'Think past the first 5 minutes.', `<p>A craving only shows the pleasant beginning. Picture the whole scene: how you feel an hour later, the next day, a month from now if you keep going. Then picture the alternative movie, where you didn't give in.</p>`],
      ['🖐️', '5-4-3-2-1 grounding', 'Come back to the present using your senses.', `<p>Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell and 1 you taste. This pulls your mind out of the craving loop and calms your nervous system.</p>`],
      ['🫁', 'Box breathing', 'Breathe in 4, hold 4, out 4, hold 4.', `<p>Used even by the military to manage stress. Repeat for 2 to 4 minutes. Slow exhaling activates the parasympathetic system, reducing anxiety and impulsiveness. Available guided in SOS.</p>`],
      ['🏃', 'Move your body', 'Exercise reduces cravings on the spot.', `<p>Studies show that even 10 minutes of moderate activity (brisk walking, stairs, jumping jacks) reduce craving intensity, especially for nicotine and alcohol. Exercise also restores some of the dopamine the habit used to provide.</p>`],
      ['🫂', 'Have a support buddy', 'Nobody has to do this alone.', `<p>Tell someone you trust and agree: “when a craving hits, I'll text you.” Groups like AA, NA, Nicotine Anonymous or online groups also help a lot. Talking takes away the power of the secret.</p>`],
      ['📅', 'Just for today', 'Don\u2019t think about “never again.”', `<p>“Never again” is scary and paralyzing. Commit only to today — use the daily pledge button on the home screen. Tomorrow, you make the same choice again.</p>`],
      ['😴', 'Take care of the basics', 'Sleep, food and routine.', `<p>Poor sleep, skipped meals and no routine greatly increase the chance of relapse. Prioritize 7–9 hours of sleep, regular meals and a fixed wake-up time.</p>`],
      ['↺', 'Dealing with a relapse', 'A relapse is part of the process, not the end.', `<p>Avoid the “I already blew it, so why not go all in” thinking (the abstinence violation effect). Instead:</p><ol><li>Stop as soon as you notice — one slip doesn't have to become a week.</li><li>Be kind to yourself: too much guilt feeds the cycle.</li><li>Write down the trigger and what you'd do differently.</li><li>Restart the counter. Your best streak stays on record.</li></ol>`],
      ['🩺', 'Get professional help', 'Some addictions need medical support.', `<p>Alcohol, benzodiazepines and other substances can cause dangerous withdrawal — <b>don't stop abruptly without medical advice</b>. Psychologists, psychiatrists and local addiction services can help with therapy and, when appropriate, medication. In Brazil, <b>CAPS AD</b> (free through SUS) and Disque Saúde <b>136</b> can help.</p>`],
    ],
    es: [
      ['🌊', 'Surfear el antojo (Urge Surfing)', 'Observa las ganas sin obedecerlas.', `<p>Técnica de prevención de recaídas basada en mindfulness. El antojo es como una ola: sube, llega a un pico y baja — normalmente en menos de 30 minutos.</p><ol><li>Detente y nota: “tengo ganas”.</li><li>Localiza dónde aparecen en tu cuerpo.</li><li>Respira y observa cómo cambia la sensación, sin juzgarla.</li><li>Ponle una nota de 0–10 cada minuto y nota cómo baja.</li></ol><p>Cuantas más olas surfeas sin ceder, más débiles se vuelven.</p>`],
      ['⏳', 'La regla de los 15 minutos', 'Aplaza la decisión, no la prohíbas.', `<p>Cuando lleguen las ganas, di: “puedo decidir dentro de 15 minutos”. Pon un temporizador y haz otra cosa. La mayoría de las veces, cuando termina el tiempo, las ganas ya pasaron. Si no, aplaza otros 15.</p>`],
      ['🗺️', 'Mapea tus detonantes', 'Conoce lo que dispara las ganas.', `<p>Todo hábito sigue un ciclo: <b>detonante → rutina → recompensa</b>. Registra cada antojo en la app (botón “Registrar antojo”) y, después de una o dos semanas, mira en la pestaña Progreso qué detonantes aparecen más.</p><ul><li><b>Lugares</b>: evítalos o cambia la rutina en ellos.</li><li><b>Horarios</b>: planea otra actividad para ese momento.</li><li><b>Emociones</b>: crea una respuesta alternativa (respirar, caminar, llamar).</li><li><b>Personas</b>: habla con ellas o reduce el contacto al principio.</li></ul>`],
      ['🔁', 'Sustituye la rutina', 'Mantén el detonante, cambia la acción.', `<p>Es más fácil cambiar un hábito que simplemente borrarlo. Define antes: “cuando sienta <i>X</i>, haré <i>Y</i>”.</p><ul><li>Cigarrillo después del café → 10 respiraciones profundas o chicle.</li><li>Celular en la cama → libro en la mesita de noche, celular fuera del cuarto.</li><li>Bebida después del trabajo → ducha + té o agua con gas.</li></ul>`],
      ['🚧', 'Crea fricción', 'Haz que el vicio sea más difícil de alcanzar.', `<p>Cuantos más pasos haya entre tú y el vicio, más tiempo tiene tu mente racional para actuar.</p><ul><li>Tira lo que tengas guardado en casa.</li><li>Usa bloqueadores de sitios y apps, con la contraseña guardada por otra persona.</li><li>Borra contactos y accesos directos ligados al vicio.</li><li>No lleves dinero ni tarjeta en situaciones de riesgo.</li></ul>`],
      ['🛑', 'HALT', 'Hambre, Ira, Soledad, Cansancio.', `<p>Antes de ceder, pregunta: ¿tengo <b>H</b>ambre (Hungry), <b>I</b>ra (Angry), <b>S</b>oledad (Lonely) o <b>C</b>ansancio (Tired)? Estas cuatro condiciones derriban el autocontrol. Resolver la necesidad real suele apagar el antojo.</p>`],
      ['🎬', 'Mira la película hasta el final', 'Piensa más allá de los primeros 5 minutos.', `<p>Las ganas solo muestran el comienzo placentero. Imagina la escena completa: cómo te sientes 1 hora después, al día siguiente, dentro de un mes si sigues. Luego imagina la película alternativa, en la que no cediste.</p>`],
      ['🖐️', 'Anclaje 5-4-3-2-1', 'Vuelve al presente usando los sentidos.', `<p>Di 5 cosas que ves, 4 que puedes tocar, 3 que oyes, 2 que hueles y 1 que saboreas. Esto saca la mente del bucle de las ganas y calma el sistema nervioso.</p>`],
      ['🫁', 'Respiración cuadrada', 'Inhala 4, sostén 4, exhala 4, sostén 4.', `<p>Usada incluso por militares para controlar el estrés. Repite de 2 a 4 minutos. Exhalar despacio activa el sistema parasimpático, reduciendo la ansiedad y la impulsividad. Disponible guiada en SOS.</p>`],
      ['🏃', 'Mueve el cuerpo', 'El ejercicio reduce el antojo al instante.', `<p>Los estudios muestran que incluso 10 minutos de actividad moderada (caminata rápida, escaleras, saltos) reducen la intensidad de las ganas, sobre todo con nicotina y alcohol. Además, el ejercicio repone parte de la dopamina que daba el vicio.</p>`],
      ['🫂', 'Ten un compañero de apoyo', 'Nadie tiene que hacerlo solo.', `<p>Cuéntaselo a una persona de confianza y acuerden: “cuando tenga ganas, te escribo”. Grupos como AA, NA, Fumadores Anónimos o grupos en línea también ayudan mucho. Hablar le quita poder al secreto.</p>`],
      ['📅', 'Solo por hoy', 'No pienses en “nunca más”.', `<p>“Nunca más” asusta y paraliza. Comprométete solo con hoy — usa el botón de compromiso diario en la pantalla de inicio. Mañana, haces la misma elección otra vez.</p>`],
      ['😴', 'Cuida la base', 'Sueño, comida y rutina.', `<p>Dormir mal, saltarse comidas y no tener rutina aumentan mucho la probabilidad de recaída. Prioriza 7–9 h de sueño, comidas regulares y una hora fija para despertar.</p>`],
      ['↺', 'Cómo manejar una recaída', 'La recaída es parte del proceso, no el final.', `<p>Evita el pensamiento “ya que fallé, me da igual todo” (efecto de violación de la abstinencia). En su lugar:</p><ol><li>Detente en cuanto lo notes — un desliz no tiene que convertirse en una semana.</li><li>Sé amable contigo: la culpa excesiva alimenta el ciclo.</li><li>Anota el detonante y qué harías diferente.</li><li>Reinicia el contador. Tu mejor racha sigue registrada.</li></ol>`],
      ['🩺', 'Busca ayuda profesional', 'Algunos vicios necesitan acompañamiento.', `<p>El alcohol, las benzodiacepinas y otras sustancias pueden causar una abstinencia peligrosa — <b>no lo dejes de golpe sin orientación médica</b>. Psicólogos, psiquiatras y los servicios locales de adicciones pueden ayudar con terapia y, cuando corresponda, medicación. En Brasil, el <b>CAPS AD</b> (gratuito por el SUS) y Disque Saúde <b>136</b>.</p>`],
    ],
  };

  /* ---------- Montagem do dicionário ---------- */
  const idx = lang === 'en' ? 1 : 2;
  const D = new Map(), U = new Map();
  if (lang !== 'pt') {
    for (const e of E) D.set(e[0], e[idx]);
    for (const v of V) {
      const b = lang === 'en' ? v[2] : v[4], r = lang === 'en' ? v[3] : v[5];
      D.set(v[0], b); D.set(v[1], r); D.set(v[0] + ' — ' + v[1], b + ' — ' + r);
    }
    for (const [k, v] of D) U.set(k.toUpperCase(), v.toUpperCase());
  }

  const R = lang === 'en' ? {
    ano: 'year', anos: 'years', dia: 'day', dias: 'days', e: 'and',
  } : { ano: 'año', anos: 'años', dia: 'día', dias: 'días', e: 'y' };
  function trDur(s) {
    let m = s.match(/^(\d+) (anos?)(?: e (\d+) d)?$/);
    if (m) return `${m[1]} ${R[m[2]]}${m[3] ? ` ${R.e} ${m[3]} d` : ''}`;
    m = s.match(/^(\d+) (dias?)$/);
    if (m) return `${m[1]} ${R[m[2]]}`;
    return null;
  }

  const P = lang === 'pt' ? [] : [
    [/^LIVRE DE (.+) HÁ$/, m => lang === 'en' ? `FREE FROM ${m[1]} FOR` : `LIBRE DE ${m[1]} DESDE HACE`],
    [/^Desde (.+)$/, m => lang === 'en' ? `Since ${m[1]}` : `Desde ${m[1]}`],
    [/^Próxima conquista: (.+?) — faltam (.+)$/, m => lang === 'en' ? `Next milestone: ${tr(m[1])} — ${trDur(m[2]) || m[2]} to go` : `Próximo logro: ${tr(m[1])} — faltan ${trDur(m[2]) || m[2]}`],
    [/^Ciclo (\d+) de (\d+)$/, m => lang === 'en' ? `Cycle ${m[1]} of ${m[2]}` : `Ciclo ${m[1]} de ${m[2]}`],
    [/^Toque ou deslize para cima · (.+)$/, m => lang === 'en' ? `Tap or swipe up · ${m[1]}` : `Toca o desliza hacia arriba · ${m[1]}`],
    [/^❤️ Favoritas \((\d+)\)$/, m => lang === 'en' ? `❤️ Favorites (${m[1]})` : `❤️ Favoritas (${m[1]})`],
    [/^✍️ Minhas \((\d+)\)$/, m => lang === 'en' ? `✍️ Mine (${m[1]})` : `✍️ Mías (${m[1]})`],
    [/^(\d+)% de (.+)$/, m => lang === 'en' ? `${m[1]}% of ${m[2]}` : `${m[1]}% de ${m[2]}`],
    [/^✓ (\d+)\/(\d+) passos$/, m => lang === 'en' ? `✓ ${m[1]}/${m[2]} steps` : `✓ ${m[1]}/${m[2]} pasos`],
    [/^💰 (.+) de (.+)$/, m => lang === 'en' ? `💰 ${m[1]} of ${m[2]}` : `💰 ${m[1]} de ${m[2]}`],
    [/^intensidade (\d+)\/10$/, m => lang === 'en' ? `intensity ${m[1]}/10` : `intensidad ${m[1]}/10`],
    [/^🌊 Fissura(.*)$/, m => (lang === 'en' ? '🌊 Craving' : '🌊 Antojo') + m[1]],
    [/^↺ Recaída(.*)$/, m => (lang === 'en' ? '↺ Relapse' : '↺ Recaída') + m[1]],
    [/^Sequência de (.+?) encerrada\.$/, m => lang === 'en' ? `Streak of ${trDur(m[1]) || m[1]} ended.` : `Racha de ${trDur(m[1]) || m[1]} terminada.`],
  ];

  /* Traduz um texto (já sem espaços nas pontas). Devolve o próprio texto se não souber. */
  function core(t) {
    if (D.has(t)) return D.get(t);
    if (U.has(t)) return U.get(t);
    const d = trDur(t); if (d) return d;
    for (const [re, fn] of P) { const m = t.match(re); if (m) return fn(m); }
    // aspas em volta
    let m = t.match(/^“([\s\S]+)”$/);
    if (m && D.has(m[1])) return `“${D.get(m[1])}”`;
    // emoji / símbolo antes ou depois
    m = t.match(/^([^\p{L}\p{N}“"]+?)\s*([\p{L}\p{N}“"][\s\S]*)$/u);
    if (m) { const r = core(m[2]); if (r !== m[2]) return m[1] + (/\s$/.test(m[1]) ? '' : ' ') + r; }
    m = t.match(/^([\s\S]*[\p{L}\p{N}.!?)])\s*([^\p{L}\p{N}]+)$/u);
    if (m && D.has(m[1])) return D.get(m[1]) + ' ' + m[2].trim();
    // partes separadas por " · "
    if (t.includes(' · ')) {
      const parts = t.split(' · '); const out = parts.map(p => { const s = p.trim(); return s ? p.replace(s, core(s)) : p; });
      if (out.some((p, i) => p !== parts[i])) return out.join(' · ');
    }
    return t;
  }
  function tr(s) {
    if (lang === 'pt' || s == null) return s;
    s = String(s);
    const t = s.trim(); if (!t) return s;
    // texto com várias linhas (ex.: registro + anotação): traduz só a primeira linha
    const nl = t.indexOf('\n');
    if (nl > 0 && !D.has(t)) { const first = t.slice(0, nl); const r = core(first); return r === first ? s : s.replace(first, r); }
    const r = core(t);
    return r === t ? s : s.replace(t, r);
  }
  window.tr = tr;

  if (lang === 'pt') return;

  /* ---------- Tradução da tela ---------- */
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  let busy = false;
  function walk(root) {
    if (root.nodeType === 3) { const v = root.nodeValue, r = tr(v); if (r !== v) root.nodeValue = r; return; }
    if (root.nodeType !== 1) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE' || root.tagName === 'TEXTAREA' && root === document.activeElement) return;
    for (const a of ATTRS) if (root.hasAttribute && root.hasAttribute(a)) { const v = root.getAttribute(a), r = tr(v); if (r !== v) root.setAttribute(a, r); }
    if (root.tagName === 'INPUT' || root.tagName === 'TEXTAREA') return;
    for (const c of root.childNodes) walk(c);
  }
  const obs = new MutationObserver(list => {
    if (busy) return; busy = true;
    try {
      for (const m of list) {
        if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') walk(m.target);
        else m.addedNodes.forEach(walk);
      }
    } finally { busy = false; }
  });
  function start() {
    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  const _confirm = window.confirm.bind(window);
  window.confirm = msg => _confirm(tr(msg));
})();
