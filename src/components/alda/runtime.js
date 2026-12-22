(() => {
const controller = new AbortController();
const timers = new Set(); const intervals = new Set(); const frames = new Set();
const listen = (target, type, fn, options) => target.addEventListener(type, fn, { ...(typeof options === 'boolean' ? {capture:options} : options), signal: controller.signal });
const setTimeout = (fn, delay) => { const id = window.setTimeout(() => { timers.delete(id); fn(); }, delay); timers.add(id); return id; };
const setInterval = (fn, delay) => { const id = window.setInterval(fn, delay); intervals.add(id); return id; };
const requestAnimationFrame = (fn) => { const id = window.requestAnimationFrame((time) => { frames.delete(id); fn(time); }); frames.add(id); return id; };
listen(document, 'alda-dispose', () => { controller.abort(); timers.forEach(window.clearTimeout); intervals.forEach(window.clearInterval); frames.forEach(window.cancelAnimationFrame); });

        (() => {
            try {
                // -----------------------------------------------------------------
                // -1. DICCIONARIO DE INTERNACIONALIZACIÓN (CASTELLANO ES / EUSKERA EU)
                // -----------------------------------------------------------------
                const translations = {
                    es: {
                        'nav.home': 'Inicio',
                        'nav.projects': 'Proyectos',
                        'nav.about': 'Sobre nosotros',
                        'nav.aboutShort': 'Nosotros',
                        'nav.contact': 'Hablemos',
                        'hero.slogan1': 'Transformamos',
                        'hero.slogan2': 'Para ti',
                        'hero.description': 'Agencia de asesoramiento estratégico y diseño de servicios especializada en los sectores <strong class="font-semibold text-alda-navy">sanitario, social y sociosanitario</strong>',
                        'hero.quote': '"Diseñamos el cambio contigo, desde la estrategia y la empatía."',
                        'hero.cta': 'Descubre cómo transformamos',
                        'services.heading': 'Qué ofrecemos',
                        'services.intro': 'Aplicamos diseño estratégico centrado en las personas, combinado con tecnología con sentido, para crear soluciones que realmente transformen las organizaciones del sector sociosanitario.',
                        'services.s1.title': 'Diseño de servicios',
                        'services.s1.desc': 'Creación de servicios centrados en las personas y adaptados al contexto sociosanitario.',
                        'services.s2.title': 'Innovación y gestión del cambio',
                        'services.s2.desc': 'Acompañamiento en procesos de transformación e implementación de innovaciones.',
                        'services.s3.title': 'Consultoría de negocios',
                        'services.s3.desc': 'Asesoramiento estratégico para el desarrollo y crecimiento sostenible de organizaciones del sector sociosanitario.',
                        'services.s4.title': 'Oficina técnica',
                        'services.s4.desc': 'Soporte técnico especializado para proyectos complejos del ámbito sociosanitario.',
                        'services.s5.title': 'Interoperabilidad sociosanitaria',
                        'services.s5.desc': 'Soluciones para la integración, coordinación y comunicación entre sistemas y organizaciones.',
                        'services.s6.title': 'Asesoramiento tecnológico',
                        'services.s6.desc': 'Asesoramos y apoyamos en el uso de tecnología según las necesidades del cliente y/o proyecto.',
                        'services.howHeading': 'Cómo lo hacemos',
                        'services.how1.title': 'Organización',
                        'services.how1.desc': 'Rediseño de estructuras y procesos organizacionales para optimizar el funcionamiento y la eficiencia.',
                        'services.how2.title': 'Experiencia',
                        'services.how2.desc': 'Mejora de la experiencia de usuarios, pacientes y profesionales a través del diseño centrado en personas.',
                        'services.how3.title': 'Servicio',
                        'services.how3.desc': 'Diseño e implementación de servicios innovadores que respondan a las necesidades reales del sector.',
                        'services.how4.title': 'Estrategia',
                        'services.how4.desc': 'Desarrollo de estrategias sostenibles y planes de transformación adaptados a cada contexto.',
                        'services.quote': '"No llevamos recetas. Escuchamos, analizamos y diseñamos procesos que respondan al propósito de cada organización."',
                        'method.heading': 'Nuestro enfoque y metodología',
                        'method.badgeLabel': 'Metodología',
                        'method.subHeading': 'Metodología A2U',
                        'method.p1': 'Nuestra metodología propia basada en <strong class="text-alda-navy font-semibold">Human-Centered Design</strong> aplicado específicamente al ámbito sociosanitario, adaptada a las particularidades y necesidades de este sector.',
                        'method.p2': 'Trabajamos desde cuatro pilares fundamentales que guían nuestra metodología y definen nuestra forma de entender la transformación organizacional.',
                        'method.pillar1.title': 'Diseño <span class="highlight-phrase">centrado en las personas</span>',
                        'method.pillar1.desc': 'Ponemos a las personas en el centro de cada decisión, considerando sus necesidades, emociones y experiencias.',
                        'method.pillar2.title': '<span class="highlight-phrase">Participación</span> como motor de cambio',
                        'method.pillar2.desc': 'Involucramos activamente a todos los actores relevantes en el proceso de diseño y transformación.',
                        'method.pillar3.title': '<span class="highlight-phrase">Mirada sistémica</span> integral',
                        'method.pillar3.desc': 'Analizamos el contexto completo, considerando todas las interacciones y dependencias del sistema.',
                        'method.pillar4.title': '<span class="highlight-phrase">Adaptabilidad y acompañamiento</span> continuo',
                        'method.pillar4.desc': 'Acompañamos durante todo el proceso, adaptándonos a las necesidades cambiantes de cada organización.',
                        'partners.heading': 'Formamos parte de',
                        'partners.intro': 'Alianzas y ecosistemas referentes en diseño, datos e innovación social',
                        'projects.barTitle': 'Proyectos y Casos de Éxito',
                        'projects.cat1Pill': 'Interoperabilidad',
                        'projects.cat2Pill': 'Productos Digitales',
                        'projects.cat3Pill': 'Innovación Social',
                        'projects.cat4Pill': 'Convivenciales',
                        'projects.whatWeDid': 'Qué hicimos',
                        'projects.ourContribution': 'Nuestra aportación',
                        'projects.cat1.title': 'Interoperabilidad y Estrategia Sociosanitaria',
                        'projects.cat1.desc': 'Proyectos centrados en conectar sistemas, coordinar actores y modernizar servicios públicos complejos.',
                        'projects.p1.title': 'Oficina Técnica para la Interoperabilidad Sociosanitaria',
                        'projects.p1.sub': 'Coordinación técnica estratégica',
                        'projects.p1.tag': 'Sector público',
                        'projects.p1.meta': 'Coordinación técnica estratégica · Sector público',
                        'projects.p1.desc': 'Acompañamos el desarrollo y consolidación de la interoperabilidad sociosanitaria, coordinando informes de ética, apoyando estrategias regionales, diseñando portales y gestores de casos, y organizando encuentros del sector.',
                        'projects.p1.impact': 'Metodología y coordinación que fortalece el ecosistema sociosanitario',
                        'projects.p2.sub': 'Acompañamiento estratégico de interoperabilidad',
                        'projects.p2.tag': 'Empresas de cuidados - Atención domiciliaria',
                        'projects.p2.meta': 'Acompañamiento estratégico de interoperabilidad · Empresas de cuidados - Atención domiciliaria',
                        'projects.p2.desc': 'Facilitamos la creación de un ecosistema de interoperabilidad entre servicios sociales y sanitarios, mejorando la coordinación y continuidad asistencial.',
                        'projects.p2.impact': 'Puente tecnológico que conecta cuidados fragmentados',
                        'projects.p3.title': 'Proyecto de Teleasistencia',
                        'projects.p3.sub': 'Rediseño de servicio público',
                        'projects.p3.tag': 'Sector público',
                        'projects.p3.meta': 'Rediseño de servicio público · Sector público',
                        'projects.p3.desc': 'Lideramos la modernización integral del servicio de teleasistencia regional, aplicando un enfoque centrado en el usuario y optimizando procesos operativos.',
                        'projects.p3.impact': 'Servicio público más humano y eficiente',
                        'projects.p4.title': 'Organización de eventos sociosanitarios',
                        'projects.p4.sub': 'Organización y producción de eventos',
                        'projects.p4.tag': 'Sector público',
                        'projects.p4.meta': 'Organización y producción de eventos · Sector público',
                        'projects.p4.desc': 'Apoyamos en la estructuración del evento, creación del material necesario (guiones, material de promoción, gestión de comunicaciones, etc.).',
                        'projects.p4.impact': 'Gestión integral que facilita encuentros significativos del sector',
                        'projects.cat2.title': 'Diseño de Productos y Plataformas Digitales',
                        'projects.cat2.desc': 'Proyectos enfocados en conceptualizar, diseñar y supervisar herramientas digitales humanizadas para profesionales y ciudadanía.',
                        'projects.p5.title': 'Diseño de productos digitales sociosanitarios',
                        'projects.p5.sub': 'Diseño y supervisión de desarrollo',
                        'projects.p5.tag': 'Sector público',
                        'projects.p5.meta': 'Diseño y supervisión de desarrollo · Sector público',
                        'projects.p5.desc': 'Somos responsables de identificar necesidades de la comunidad y/o cliente, y supervisamos el diseño y desarrollo de productos como el portal sociosanitario y su área comunitaria para asegurar una adecuada experiencia de usuario.',
                        'projects.p5.impact': 'Productos digitales centrados en el usuario que conectan servicios y comunidad',
                        'projects.p6.sub': 'Diseño de servicio digital',
                        'projects.p6.tag': 'Empresas de cuidados - Atención domiciliaria',
                        'projects.p6.meta': 'Diseño de servicio digital · Empresas de cuidados - Atención domiciliaria',
                        'projects.p6.desc': 'Diseñamos una plataforma integral que digitaliza y optimiza procesos asistenciales, centrándose en la experiencia tanto de profesionales como de pacientes.',
                        'projects.p6.impact': 'Transformación digital que humaniza la tecnología en el cuidado',
                        'projects.cat3.title': 'Innovación Social y Participación Comunitaria',
                        'projects.cat3.desc': 'Iniciativas donde el foco está en el tejido social, la participación ciudadana y el empoderamiento de colectivos vulnerables o mayores.',
                        'projects.p7.sub': 'Innovación social comunitaria',
                        'projects.p7.tag': 'Centros de mayores - Entorno comunitario',
                        'projects.p7.meta': 'Innovación social comunitaria · Centros de mayores - Entorno comunitario',
                        'projects.p7.desc': 'Creamos una red de apoyo comunitario que integra herramientas digitales adaptadas para promover el envejecimiento activo en entornos rurales.',
                        'projects.p7.impact': 'Fortalecimiento de vínculos que trasciende lo digital',
                        'projects.p8.sub': 'Metodología participativa',
                        'projects.p8.tag': 'Participación ciudadana',
                        'projects.p8.meta': 'Metodología participativa · Participación ciudadana',
                        'projects.p8.desc': 'Desarrollamos una metodología que pone a las personas en situación vulnerable en el centro del diseño de servicios sociales, potenciando su participación activa.',
                        'projects.p8.impact': 'Empoderamiento real de personas usuarias como co-creadoras',
                        'projects.cat4.title': 'Entornos Convivenciales',
                        'projects.cat4.desc': 'Proyectos vinculados a espacios físicos de convivencia y a la articulación de encuentros profesionales del ecosistema.',
                        'projects.p9.title': 'Proyecto de Cohousing',
                        'projects.p9.sub': 'Integración tecnológica',
                        'projects.p9.tag': 'Vivienda colaborativa',
                        'projects.p9.meta': 'Integración tecnológica · Vivienda colaborativa',
                        'projects.p9.desc': 'Diseño de la incorporación de tecnología para el bienestar en espacios convivenciales.',
                        'projects.p9.impact': 'Tecnología humanizada que potencia la vida comunitaria',
                        'about.team.title': 'Nuestro Equipo',
                        'about.team.intro': 'Un equipo multidisciplinar con propósito donde unimos conocimiento profundo del sector sociosanitario, criterio tecnológico y diseño estratégico de servicios.',
                        'about.team.n1.title': 'Expertos en el ámbito sociosanitario, social y sanitario',
                        'about.team.n1.b1': 'Conocen en profundidad los sistemas, las políticas y las realidades de los servicios de atención.',
                        'about.team.n1.b2': 'Aportan experiencia aplicada y visión estratégica para diseñar propuestas realistas y con impacto.',
                        'about.team.n2.title': 'Especialistas en tecnología',
                        'about.team.n2.b1': 'Acompañan procesos de digitalización y desarrollo de soluciones tecnológicas con criterio.',
                        'about.team.n2.b2': 'Garantizan que la tecnología sea siempre un medio al servicio de las personas.',
                        'about.team.n3.title': 'Diseñadores estratégicos de productos y servicios',
                        'about.team.n3.b1': 'Impulsan la innovación desde el diseño.',
                        'about.team.n3.b2': 'Facilitan procesos de co-creación y crean experiencias más accesibles, empáticas y sostenibles.',
                        'about.values.title': 'Nuestros valores',
                        'about.values.v1.title': 'Compromiso y personalización',
                        'about.values.v1.desc': 'Cada proyecto es único y merece una atención personalizada que refleje las necesidades específicas de la organización.',
                        'about.values.v2.title': 'Colaboración genuina',
                        'about.values.v2.desc': 'Trabajamos codo a codo con nuestros clientes, creando alianzas duraderas basadas en la confianza mutua.',
                        'about.values.v3.title': 'Cuidado del vínculo',
                        'about.values.v3.desc': 'Priorizamos las relaciones humanas y el bienestar de todas las personas involucradas en el proceso.',
                        'about.values.v4.title': 'Discreción y respeto',
                        'about.values.v4.desc': 'Mantenemos la máxima confidencialidad y respeto hacia la información y procesos de nuestros clientes.',
                        'about.values.v5.title': 'Transformación con sentido',
                        'about.values.v5.desc': 'Cada cambio que proponemos tiene un propósito claro y aporta valor real a la organización y las personas.',
                        'about.values.v6.title': 'Innovación',
                        'about.values.v6.desc': 'Exploramos nuevas formas de hacer las cosas, adaptándonos constantemente para ofrecer soluciones creativas y efectivas.',
                        'about.timeline.title': 'Nuestro recorrido',
                        'about.timeline.y2013': 'Fundación de ALDA2U',
                        'about.timeline.y2019': 'Comienza nuestro camino en consultoría estratégica y diseño de servicios especializados en el sector salud, social y sociosanitario',
                        'about.timeline.y2020': 'Desarrollamos una metodología propia de diseño de servicios para el sector sociosanitario',
                        'about.timeline.y2021': 'Empezamos el diseño y acompañamiento de estrategias del sector público en el ámbito de sistemas de atención social y sociosanitaria',
                        'about.timeline.y2022': 'Somos una empresa 100% online',
                        'about.timeline.y2024': 'Comenzamos también a trabajar en acuerdos de colaboración con terceros',
                        'about.timeline.y2025': 'Nos especializamos en interoperabilidad sociosanitaria',
                        'about.timeline.mAptes': 'Nos asociamos a APTES',
                        'about.timeline.mEide': 'Nos asociamos a EIDE',
                        'about.timeline.mBaidata': 'Nos asociamos a BAIDATA',
                        'about.timeline.y2026': 'Nos especializamos en los entornos convivenciales y la vida comunitaria',
                        'legal.backBtn': 'Volver a la página anterior',
                        'legal.title': 'Aviso Legal',
                        'legal.subtitle': 'Condiciones generales de uso y datos identificativos de <strong class="font-semibold text-alda-navy">ALDA2U TECHNOLOGY AND SERVICES, S.L.</strong>',
                        'contact.heading': '¿Diseñamos juntos el próximo paso?',
                        'contact.intro': 'Cada desafío es único y requiere una aproximación específica. Exploremos las posibilidades que se abren cuando combinamos tu experiencia con nuestra metodología.',
                        'contact.nameLabel': 'Nombre',
                        'contact.namePlaceholder': 'Tu nombre',
                        'contact.orgLabel': 'Organización / Entidad',
                        'contact.orgPlaceholder': 'Nombre de tu organización',
                        'contact.emailLabel': 'Correo electrónico',
                        'contact.emailPlaceholder': 'nombre@organizacion.com',
                        'contact.messageLabel': '¿En qué podemos ayudarte?',
                        'contact.messagePlaceholder': 'Explícanos brevemente tu proyecto o necesidad...',
                        'contact.submitBtn': 'Enviar mensaje a alda2U',
                        'contact.feedback': '¡Gracias por escribirnos! Hemos recibido tu mensaje y nos pondremos en contacto contigo muy pronto desde el equipo de alda2U.',
                        'footer.tagline': 'Compromiso y cercanía en el cuidado<br>socio-sanitario.',
                        'footer.contactTitle': 'Información de contacto',
                        'footer.emailLabel': 'CORREO ELECTRÓNICO',
                        'footer.linkedinAction': 'alda2U · Conectar',
                        'footer.copyFeedback': '✓ Dirección info@alda2u.com copiada al portapapeles',
                        'footer.copyright': '© 2026 ALDA2U • Todos los derechos reservados.',
                        'footer.legalNotice': 'Aviso Legal'
                    },
                    eu: {
                        'nav.home': 'Hasiera',
                        'nav.projects': 'Proiektuak',
                        'nav.about': 'Guri buruz',
                        'nav.aboutShort': 'Guri buruz',
                        'nav.contact': 'Hitz egin dezagun',
                        'hero.slogan1': 'Eraldatzen dugu',
                        'hero.slogan2': 'Zuretzat',
                        'hero.description': '<strong class="font-semibold text-alda-navy">Osasun, gizarte eta arlo soziosanitarioan</strong> espezializatutako aholkularitza estrategikoko eta zerbitzu-diseinuko agentzia',
                        'hero.quote': '"Aldaketa zurekin batera diseinatzen dugu, estrategiatik eta enpatiatik."',
                        'hero.cta': 'Ezagutu nola eraldatzen dugun',
                        'services.heading': 'Zer eskaintzen dugu',
                        'services.intro': 'Pertsonengan oinarritutako diseinu estrategikoa aplikatzen dugu, zentzuzko teknologiarekin uztartuta, sektore soziosanitarioko erakundeak benetan eraldatuko dituzten irtenbideak sortzeko.',
                        'services.s1.title': 'Zerbitzu-diseinua',
                        'services.s1.desc': 'Pertsonengan oinarritutako eta testuinguru soziosanitariora egokitutako zerbitzuak sortzea.',
                        'services.s2.title': 'Berrikuntza eta aldaketaren kudeaketa',
                        'services.s2.desc': 'Eraldaketa-prozesuetan eta berrikuntzen ezarpenean laguntzea.',
                        'services.s3.title': 'Negozio-aholkularitza',
                        'services.s3.desc': 'Sektore soziosanitarioko erakundeen garapen eta hazkunde jasangarrirako aholkularitza estrategikoa.',
                        'services.s4.title': 'Bulego teknikoa',
                        'services.s4.desc': 'Arlo soziosanitarioko proiektu konplexuetarako laguntza tekniko espezializatua.',
                        'services.s5.title': 'Elkarreragingarritasun soziosanitarioa',
                        'services.s5.desc': 'Sistemen eta erakundeen arteko integrazio, koordinazio eta komunikaziorako irtenbideak.',
                        'services.s6.title': 'Aholkularitza teknologikoa',
                        'services.s6.desc': 'Teknologiaren erabileran aholkatu eta laguntzen dugu, bezeroaren eta/edo proiektuaren beharren arabera.',
                        'services.howHeading': 'Nola egiten dugu',
                        'services.how1.title': 'Antolaketa',
                        'services.how1.desc': 'Antolaketa-egiturak eta -prozesuak birdiseinatzea, funtzionamendua eta eraginkortasuna optimizatzeko.',
                        'services.how2.title': 'Esperientzia',
                        'services.how2.desc': 'Erabiltzaileen, pazienteen eta profesionalen esperientzia hobetzea, pertsonengan oinarritutako diseinuaren bidez.',
                        'services.how3.title': 'Zerbitzua',
                        'services.how3.desc': 'Sektorearen benetako beharrei erantzuten dieten zerbitzu berritzaileak diseinatzea eta ezartzea.',
                        'services.how4.title': 'Estrategia',
                        'services.how4.desc': 'Testuinguru bakoitzera egokitutako estrategia jasangarriak eta eraldaketa-planak garatzea.',
                        'services.quote': '"Ez dugu errezetarik ekartzen. Entzun, aztertu eta erakunde bakoitzaren helburuari erantzuten dioten prozesuak diseinatzen ditugu."',
                        'method.heading': 'Gure ikuspegia eta metodologia',
                        'method.badgeLabel': 'Metodologia',
                        'method.subHeading': 'A2U metodologia',
                        'method.p1': 'Gure metodologia propioa <strong class="text-alda-navy font-semibold">Human-Centered Design</strong> ikuspegian oinarritzen da, eta berariaz arlo soziosanitariora aplikatzen dugu, sektore honen berezitasun eta beharretara egokituta.',
                        'method.p2': 'Lau oinarri nagusitatik abiatuta lan egiten dugu; horiek gidatzen dute gure metodologia eta zehazten dute antolaketa-eraldaketa ulertzeko dugun modua.',
                        'method.pillar1.title': '<span class="highlight-phrase">Pertsonengan oinarritutako</span> diseinua',
                        'method.pillar1.desc': 'Pertsonak jartzen ditugu erabaki bakoitzaren erdigunean, haien beharrak, emozioak eta esperientziak kontuan hartuta.',
                        'method.pillar2.title': '<span class="highlight-phrase">Parte-hartzea</span>, aldaketaren motor',
                        'method.pillar2.desc': 'Eragile garrantzitsu guztiak modu aktiboan inplikatzen ditugu diseinu- eta eraldaketa-prozesuan.',
                        'method.pillar3.title': '<span class="highlight-phrase">Ikuspegi sistematiko</span> integrala',
                        'method.pillar3.desc': 'Testuinguru osoa aztertzen dugu, sistemaren elkarreragin eta mendekotasun guztiak kontuan hartuta.',
                        'method.pillar4.title': '<span class="highlight-phrase">Egokitzapena</span> eta etengabeko <span class="highlight-phrase">laguntza</span>',
                        'method.pillar4.desc': 'Prozesu osoan zehar laguntzen dugu, erakunde bakoitzaren behar aldakorretara egokituz.',
                        'partners.heading': 'Hauen parte gara',
                        'partners.intro': 'Diseinuan, datuetan eta gizarte-berrikuntzan erreferente diren aliantzak eta ekosistemak',
                        'projects.barTitle': 'Proiektuak eta Kasu Arrakastatsuak',
                        'projects.cat1Pill': 'Elkarreragingarritasuna',
                        'projects.cat2Pill': 'Produktu Digitalak',
                        'projects.cat3Pill': 'Gizarte Berrikuntza',
                        'projects.cat4Pill': 'Bizikidetza-inguruneak',
                        'projects.whatWeDid': 'Zer egin genuen',
                        'projects.ourContribution': 'Gure ekarpena',
                        'projects.cat1.title': 'Elkarreragingarritasuna eta Estrategia Soziosanitarioa',
                        'projects.cat1.desc': 'Sistemak konektatzera, eragileak koordinatzera eta zerbitzu publiko konplexuak modernizatzera bideratutako proiektuak.',
                        'projects.p1.title': 'Elkarreragingarritasun Soziosanitariorako Bulego Teknikoa',
                        'projects.p1.sub': 'Koordinazio tekniko estrategikoa',
                        'projects.p1.tag': 'Sektore publikoa',
                        'projects.p1.meta': 'Koordinazio tekniko estrategikoa · Sektore publikoa',
                        'projects.p1.desc': 'Elkarreragingarritasun soziosanitarioaren garapenean eta sendotzean laguntzen dugu: etika-txostenak koordinatuz, eskualdeko estrategiak babestuz, atariak eta kasu-kudeatzaileak diseinatuz eta sektoreko topaketak antolatuz.',
                        'projects.p1.impact': 'Ekosistema soziosanitarioa indartzen duen metodologia eta koordinazioa',
                        'projects.p2.sub': 'Elkarreragingarritasunerako bidelaguntza estrategikoa',
                        'projects.p2.tag': 'Zaintza-enpresak - Etxez etxeko arreta',
                        'projects.p2.meta': 'Elkarreragingarritasunerako bidelaguntza estrategikoa · Zaintza-enpresak - Etxez etxeko arreta',
                        'projects.p2.desc': 'Gizarte- eta osasun-zerbitzuen arteko elkarreragingarritasun-ekosistema bat sortzea erraztu genuen, koordinazioa eta asistentzia-jarraitutasuna hobetuz.',
                        'projects.p2.impact': 'Zaintza zatikatuak konektatzen dituen zubi teknologikoa',
                        'projects.p3.title': 'Telelaguntza Proiektua',
                        'projects.p3.sub': 'Zerbitzu publikoaren birdiseinua',
                        'projects.p3.tag': 'Sektore publikoa',
                        'projects.p3.meta': 'Zerbitzu publikoaren birdiseinua · Sektore publikoa',
                        'projects.p3.desc': 'Eskualdeko telelaguntza-zerbitzuaren modernizazio integralaren buru izan ginen, erabiltzailearengan zentratutako ikuspegia aplikatuz eta prozesu operatiboak optimizatuz.',
                        'projects.p3.impact': 'Zerbitzu publiko gizatiarragoa eta eraginkorragoa',
                        'projects.p4.title': 'Ekitaldi soziosanitarioen antolaketa',
                        'projects.p4.sub': 'Ekitaldien antolaketa eta ekoizpena',
                        'projects.p4.tag': 'Sektore publikoa',
                        'projects.p4.meta': 'Ekitaldien antolaketa eta ekoizpena · Sektore publikoa',
                        'projects.p4.desc': 'Ekitaldiaren egituraketan eta beharrezko materialaren sorkuntzan laguntzen dugu (gidoiak, sustapen-materiala, komunikazioen kudeaketa, etab.).',
                        'projects.p4.impact': 'Sektoreko topaketa esanguratsuak errazten dituen kudeaketa integrala',
                        'projects.cat2.title': 'Produktu eta Plataforma Digitalen Diseinua',
                        'projects.cat2.desc': 'Profesionalentzako eta herritarrentzako tresna digital gizatiartuak kontzeptualizatzera, diseinatzera eta gainbegiratzera bideratutako proiektuak.',
                        'projects.p5.title': 'Produktu digital soziosanitarioen diseinua',
                        'projects.p5.sub': 'Garapenaren diseinua eta gainbegiratzea',
                        'projects.p5.tag': 'Sektore publikoa',
                        'projects.p5.meta': 'Garapenaren diseinua eta gainbegiratzea · Sektore publikoa',
                        'projects.p5.desc': 'Komunitatearen eta/edo bezeroaren beharrak identifikatzeaz arduratzen gara, eta atari soziosanitarioa eta bere komunitate-eremua bezalako produktuen diseinua eta garapena gainbegiratzen ditugu, erabiltzaile-esperientzia egokia bermatzeko.',
                        'projects.p5.impact': 'Zerbitzuak eta komunitatea konektatzen dituzten erabiltzailearengan zentratutako produktu digitalak',
                        'projects.p6.sub': 'Zerbitzu digitalaren diseinua',
                        'projects.p6.tag': 'Zaintza-enpresak - Etxez etxeko arreta',
                        'projects.p6.meta': 'Zerbitzu digitalaren diseinua · Zaintza-enpresak - Etxez etxeko arreta',
                        'projects.p6.desc': 'Asistentzia-prozesuak digitalizatzen eta optimizatzen dituen plataforma integral bat diseinatu genuen, bai profesionalen bai pazienteen esperientzian zentratuta.',
                        'projects.p6.impact': 'Zaintzan teknologia gizatiartzen duen eraldaketa digitala',
                        'projects.cat3.title': 'Gizarte Berrikuntza eta Komunitatearen Partaidetza',
                        'projects.cat3.desc': 'Gizarte-ehunean, herritarren partaidetzan eta kolektibo zaurgarrien edo adinekoen ahalduntzean fokua jartzen duten ekimenak.',
                        'projects.p7.sub': 'Gizarte-berrikuntza komunitarioa',
                        'projects.p7.tag': 'Adinekoen zentroak - Ingurune komunitarioa',
                        'projects.p7.meta': 'Gizarte-berrikuntza komunitarioa · Adinekoen zentroak - Ingurune komunitarioa',
                        'projects.p7.desc': 'Landa-inguruneetan zahartze aktiboa sustatzeko tresna digital egokituak integratzen dituen laguntza-sare komunitario bat sortu genuen.',
                        'projects.p7.impact': 'Arlo digitalaz harago doan loturen sendotzea',
                        'projects.p8.sub': 'Metodologia parte-hartzailea',
                        'projects.p8.tag': 'Herritarren partaidetza',
                        'projects.p8.meta': 'Metodologia parte-hartzailea · Herritarren partaidetza',
                        'projects.p8.desc': 'Egoera zaurgarrian dauden pertsonak gizarte-zerbitzuen diseinuaren erdigunean jartzen dituen metodologia garatu genuen, haien partaidetza aktiboa indartuz.',
                        'projects.p8.impact': 'Erabiltzaileen benetako ahalduntzea sortzailekide gisa',
                        'projects.cat4.title': 'Bizikidetza-inguruneak',
                        'projects.cat4.desc': 'Bizikidetzako espazio fisikoekin eta ekosistemako topaketa profesionalen artikulazioarekin lotutako proiektuak.',
                        'projects.p9.title': 'Cohousing Proiektua',
                        'projects.p9.sub': 'Integrazio teknologikoa',
                        'projects.p9.tag': 'Etxebizitza kolaboratiboa',
                        'projects.p9.meta': 'Integrazio teknologikoa · Etxebizitza kolaboratiboa',
                        'projects.p9.desc': 'Bizikidetza-espazioetan ongizaterako teknologia txertatzeko diseinua.',
                        'projects.p9.impact': 'Bizitza komunitarioa indartzen duen teknologia gizatiartua',
                        'about.team.title': 'Gure Ekipoa',
                        'about.team.intro': 'Diziplina anitzeko taldea gara, ikuspegi integrala eta eremu soziosanitarioan esperientzia zabala dituena. Diseinu estrategikoa, berrikuntza teknologikoa eta giza sentsibilitatea uztartzen ditugu, erakundeei beren eraldaketa- eta etengabeko hobekuntza-prozesuetan laguntzeko.',
                        'about.team.n1.title': 'Arlo soziosanitarioan, sozialean eta sanitarioan adituak',
                        'about.team.n1.b1': 'Sakonki ezagutzen dituzte arreta-zerbitzuen sistemak, politikak eta errealitateak.',
                        'about.team.n1.b2': 'Esperientzia aplikatua eta ikuspegi estrategikoa ekartzen dituzte proposamen errealistak eta eragin handikoak diseinatzeko.',
                        'about.team.n2.title': 'Teknologian espezialistak',
                        'about.team.n2.b1': 'Digitalizazio-prozesuetan eta soluzio teknologikoen garapenean irizpidez laguntzen dute.',
                        'about.team.n2.b2': 'Teknologia beti pertsonen zerbitzura dagoen bitarteko bat izatea bermatzen dute.',
                        'about.team.n3.title': 'Produktu eta zerbitzuen diseinatzaile estrategikoak',
                        'about.team.n3.b1': 'Berrikuntza diseinutik bultzatzen dute.',
                        'about.team.n3.b2': 'Sorkuntza-prozesu bateratuak errazten dituzte eta esperientzia irisgarriagoak, enpatikoagoak eta jasangarriagoak sortzen dituzte.',
                        'about.values.title': 'Gure balioak',
                        'about.values.v1.title': 'Konpromisoa eta pertsonalizazioa',
                        'about.values.v1.desc': 'Proiektu bakoitza bakarra da, eta erakundearen behar zehatzak islatuko dituen arreta pertsonalizatua eskatzen du.',
                        'about.values.v2.title': 'Benetako lankidetza',
                        'about.values.v2.desc': 'Gure bezeroekin batera lan egiten dugu, elkarrekiko konfiantzan oinarritutako aliantza iraunkorrak sortuz.',
                        'about.values.v3.title': 'Loturaren zaintza',
                        'about.values.v3.desc': 'Giza harremanak eta prozesuan parte hartzen duten pertsona guztien ongizatea lehenesten ditugu.',
                        'about.values.v4.title': 'Diskrezioa eta errespetua',
                        'about.values.v4.desc': 'Konfidentzialtasun osoa eta errespetua gordetzen ditugu gure bezeroen informazioarekiko eta prozesuekiko.',
                        'about.values.v5.title': 'Zentzudun eraldaketa',
                        'about.values.v5.desc': 'Proposatzen dugun aldaketa orok helburu argia du eta benetako balioa ematen die erakundeari eta pertsonei.',
                        'about.values.v6.title': 'Berrikuntza',
                        'about.values.v6.desc': 'Gauzak egiteko modu berriak esploratzen ditugu, etengabe egokituz irtenbide sortzaile eta eraginkorrak eskaintzeko.',
                        'about.timeline.title': 'Gure ibilbidea',
                        'about.timeline.y2013': 'ALDA2Uren sorrera',
                        'about.timeline.y2019': 'Osasun, gizarte eta arlo soziosanitarioan espezializatutako aholkularitza estrategikoan eta zerbitzu-diseinuan gure bidea hasten da',
                        'about.timeline.y2020': 'Arlo soziosanitariorako zerbitzu-diseinuko metodologia propioa garatzen dugu',
                        'about.timeline.y2021': 'Gizarte- eta osasun-arretako sistemen esparruan sektore publikoko estrategiak diseinatzen eta laguntzen hasten gara',
                        'about.timeline.y2022': '% 100 online den enpresa gara',
                        'about.timeline.y2024': 'Hirugarrenekin lankidetza-hitzarmenetan lan egiten ere hasten gara',
                        'about.timeline.y2025': 'Elkarreragingarritasun soziosanitarioan espezializatzen gara',
                        'about.timeline.mAptes': 'APTESekin elkartzen gara',
                        'about.timeline.mEide': 'EIDErekin elkartzen gara',
                        'about.timeline.mBaidata': 'BAIDATArekin elkartzen gara',
                        'about.timeline.y2026': 'Bizikidetza-inguruneetan eta bizitza komunitarioan espezializatzen gara',
                        'legal.backBtn': 'Itzuli aurreko orrira',
                        'legal.title': 'Lege Oharra',
                        'legal.subtitle': '<strong class="font-semibold text-alda-navy">ALDA2U TECHNOLOGY AND SERVICES, S.L.</strong> sozietatearen erabilera-baldintza orokorrak eta identifikazio-datuak',
                        'contact.heading': 'Diseinatuko dugu elkarrekin hurrengo urratsa?',
                        'contact.intro': 'Erronka bakoitza bakarra da, eta hurbilketa espezifikoa eskatzen du. Azter ditzagun zure esperientzia eta gure metodologia uztartzean sortzen diren aukerak.',
                        'contact.nameLabel': 'Izena',
                        'contact.namePlaceholder': 'Zure izena',
                        'contact.orgLabel': 'Erakundea / Entitatea',
                        'contact.orgPlaceholder': 'Zure erakundearen izena',
                        'contact.emailLabel': 'Posta elektronikoa',
                        'contact.emailPlaceholder': 'izena@erakundea.com',
                        'contact.messageLabel': 'Zertan lagun zaitzakegu?',
                        'contact.messagePlaceholder': 'Azaldu iezaguzu laburki zure proiektua edo beharra...',
                        'contact.submitBtn': 'Bidali mezua alda2Uri',
                        'contact.feedback': 'Eskerrik asko guri idazteagatik! Zure mezua jaso dugu eta laster jarriko gara zurekin harremanetan alda2Uko taldetik.',
                        'footer.tagline': 'Konpromisoa eta hurbiltasuna zaintza<br>soziosanitarioan.',
                        'footer.contactTitle': 'Harremanetarako informazioa',
                        'footer.emailLabel': 'POSTA ELEKTRONIKOA',
                        'footer.linkedinAction': 'alda2U · Konektatu',
                        'footer.copyFeedback': '✓ info@alda2u.com helbidea arbelean kopiatu da',
                        'footer.copyright': '© 2026 ALDA2U • Eskubide guztiak erreserbatuta.',
                        'footer.legalNotice': 'Lege Oharra'
                    }
                };

                let currentLang = 'es';
                const langButtons = document.querySelectorAll('[data-lang-btn]');
                const legalBodyEs = document.getElementById('legal-body-es');
                const legalBodyEu = document.getElementById('legal-body-eu');
                const methodBadgeContainer = document.getElementById('method-badge-container');
                const methodBadgeLabelEl = methodBadgeContainer ? methodBadgeContainer.querySelector('[data-i18n="method.badgeLabel"]') : null;

                function updateDocumentTitle(pageKey) {
                    const titlesByLang = {
                        es: {
                            inicio: 'alda2U | Asesoramiento Estratégico y Diseño de Servicios',
                            proyectos: 'alda2U | Proyectos y Casos de Éxito',
                            nosotros: 'Sobre nosotros | alda2U · Asesoramiento Estratégico y Diseño de Servicios',
                            'aviso-legal': 'Aviso Legal | alda2U · ALDA2U TECHNOLOGY AND SERVICES, S.L.'
                        },
                        eu: {
                            inicio: 'alda2U | Aholkularitza Estrategikoa eta Zerbitzuen Diseinua',
                            proyectos: 'alda2U | Proiektuak eta Kasu Arrakastatsuak',
                            nosotros: 'Guri buruz | alda2U · Aholkularitza Estrategikoa eta Zerbitzuen Diseinua',
                            'aviso-legal': 'Lege Oharra | alda2U · ALDA2U TECHNOLOGY AND SERVICES, S.L.'
                        }
                    };
                    const langTitles = titlesByLang[currentLang] || titlesByLang.es;
                    document.title = langTitles[pageKey] || langTitles.nosotros;
                }

                function setLanguage(lang) {
                    if (!translations[lang]) return;
                    currentLang = lang;
                    document.documentElement.lang = lang;

                    // Actualizar botones activos ES / EU (escritorio y móvil)
                    langButtons.forEach(btn => {
                        const isSelected = btn.getAttribute('data-lang-btn') === lang;
                        if (isSelected) {
                            btn.classList.add('bg-alda-navy', 'text-white', 'shadow-xs');
                            btn.classList.remove('text-slate-600', 'hover:text-alda-navy');
                        } else {
                            btn.classList.remove('bg-alda-navy', 'text-white', 'shadow-xs');
                            btn.classList.add('text-slate-600', 'hover:text-alda-navy');
                        }
                    });

                    // Traducir textos simples
                    document.querySelectorAll('[data-i18n]').forEach(el => {
                        const key = el.getAttribute('data-i18n');
                        if (translations[lang][key] !== undefined) {
                            el.textContent = translations[lang][key];
                        }
                    });

                    // Traducir textos con HTML enriquecido
                    document.querySelectorAll('[data-i18n-html]').forEach(el => {
                        const key = el.getAttribute('data-i18n-html');
                        if (translations[lang][key] !== undefined) {
                            el.innerHTML = translations[lang][key];
                        }
                    });

                    // Traducir placeholders de inputs y textarea
                    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                        const key = el.getAttribute('data-i18n-placeholder');
                        if (translations[lang][key] !== undefined) {
                            el.setAttribute('placeholder', translations[lang][key]);
                        }
                    });

                    // Alternar bloque legal completo ES / EU
                    if (legalBodyEs && legalBodyEu) {
                        if (lang === 'eu') {
                            legalBodyEs.classList.add('hidden');
                            legalBodyEu.classList.remove('hidden');
                        } else {
                            legalBodyEu.classList.add('hidden');
                            legalBodyEs.classList.remove('hidden');
                        }
                    }

                    // Invertir orden visual en el centro de la ilustración A2U en euskera (A2U METODOLOGIA)
                    if (methodBadgeContainer && methodBadgeLabelEl) {
                        if (lang === 'eu') {
                            methodBadgeContainer.classList.remove('flex-col');
                            methodBadgeContainer.classList.add('flex-col-reverse');
                            methodBadgeLabelEl.classList.remove('mb-1.5');
                            methodBadgeLabelEl.classList.add('mt-1.5');
                        } else {
                            methodBadgeContainer.classList.remove('flex-col-reverse');
                            methodBadgeContainer.classList.add('flex-col');
                            methodBadgeLabelEl.classList.remove('mt-1.5');
                            methodBadgeLabelEl.classList.add('mb-1.5');
                        }
                    }

                    updateDocumentTitle(currentPage);
                }

                langButtons.forEach(btn => {
                    listen(btn, 'click', () => {
                        const selectedLang = btn.getAttribute('data-lang-btn');
                        if (selectedLang && selectedLang !== currentLang) {
                            setLanguage(selectedLang);
                        }
                    });
                });

                // -----------------------------------------------------------------
                // 0. SISTEMA DE NAVEGACIÓN ENTRE LAS PÁGINAS INDEPENDIENTES
                // -----------------------------------------------------------------
                const pages = {
                    inicio: document.getElementById('page-inicio'),
                    proyectos: document.getElementById('page-proyectos'),
                    nosotros: document.getElementById('page-nosotros'),
                    'aviso-legal': document.getElementById('page-aviso-legal')
                };

                let currentPage = document.getElementById('alda-site').dataset.page;
                let previousPage = 'inicio';

                const navLinks = document.querySelectorAll('.nav-link');
                const pageTriggers = document.querySelectorAll('[data-page-link]');
                const legalBackBtn = document.getElementById('legal-back-btn');

                function switchPage(targetPage, targetSectionId = null) {
                    if (targetPage !== currentPage) { document.dispatchEvent(new CustomEvent('alda-navigate', { detail: { page: targetPage, section: targetSectionId, lang: currentLang } })); return; }
                    if (!pages[targetPage]) return;

                    if (targetPage !== currentPage && currentPage !== 'aviso-legal') {
                        previousPage = currentPage;
                    }
                    currentPage = targetPage;

                    // Ocultar todas las páginas y mostrar la seleccionada
                    Object.entries(pages).forEach(([key, el]) => {
                        if (!el) return;
                        if (key === targetPage) {
                            el.classList.remove('hidden');
                        } else {
                            el.classList.add('hidden');
                        }
                    });

                    // Actualizar estado activo en enlaces del menú (escritorio y móvil)
                    navLinks.forEach(link => {
                        const linkPage = link.getAttribute('data-page-link');
                        if (linkPage === targetPage) {
                            link.classList.add('text-alda-navy', 'font-semibold', 'border-b-2', 'border-alda-mint', 'pb-0.5');
                        } else {
                            link.classList.remove('text-alda-navy', 'font-semibold', 'border-b-2', 'border-alda-mint', 'pb-0.5');
                        }
                    });

                    // Actualizar título de pestaña según página e idioma activo
                    updateDocumentTitle(targetPage);

                    // Hacer visibles los bloques reveal-up de la página activa
                    const activeReveals = pages[targetPage].querySelectorAll('.reveal-up');
                    activeReveals.forEach(el => {
                        el.classList.add('is-visible');
                    });

                    // Desplazamiento hacia arriba o hacia sección específica
                    if (targetSectionId) {
                        requestAnimationFrame(() => {
                            const sectionEl = document.getElementById(targetSectionId);
                            if (sectionEl) {
                                sectionEl.scrollIntoView({ behavior: 'smooth' });
                            }
                        });
                    } else {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }

                    // Recalcular animación de Metodología A2U y reiniciar barra de progreso del carrusel al volver a Inicio
                    if (targetPage === 'inicio') {
                        if (typeof updateMethodologyAnimation === 'function') {
                            requestAnimationFrame(updateMethodologyAnimation);
                        }
                        if (typeof restartSlideProgressBar === 'function') {
                            restartSlideProgressBar();
                        }
                    }
                }

                pageTriggers.forEach(trigger => {
                    listen(trigger, 'click', (e) => {
                        const targetPage = trigger.getAttribute('data-page-link');
                        const targetSection = trigger.getAttribute('data-section');
                        if (targetPage) {
                            e.preventDefault();
                            switchPage(targetPage, targetSection);
                        }
                    });
                });

                if (legalBackBtn) {
                    listen(legalBackBtn, 'click', () => {
                        switchPage(previousPage || 'inicio');
                    });
                }



                // -----------------------------------------------------------------
                // 3. MOTOR DEL CARRUSEL INFINITO CONTINUO FULL-WIDTH DE SERVICIOS
                // -----------------------------------------------------------------
                const carouselWrapper = document.getElementById('services-carousel-wrapper');
                const carouselTrack = document.getElementById('services-carousel-track');
                const originalSlides = Array.from(document.querySelectorAll('.service-slide'));
                const serviceDots = document.querySelectorAll('.service-dot');
                const prevServiceBtn = document.getElementById('services-prev-btn');
                const nextServiceBtn = document.getElementById('services-next-btn');
                const progressFill = document.getElementById('services-progress-fill');

                const totalRealSlides = originalSlides.length;
                let visualIndex = 1; // Posición 1 = Primera diapositiva real (Diseño de servicios)
                let isTransitioning = false;
                let transitionFallbackTimer = null;
                let carouselInterval = null;
                let carouselPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const pauseButton = document.getElementById('services-pause-btn');
                if (pauseButton) listen(pauseButton, 'click', () => { carouselPaused = !carouselPaused; pauseButton.textContent = carouselPaused ? '▶' : 'Ⅱ'; pauseButton.setAttribute('aria-label', carouselPaused ? 'Reanudar carrusel' : 'Pausar carrusel'); pauseButton.setAttribute('aria-pressed', String(carouselPaused)); if (carouselPaused) { clearInterval(carouselInterval); progressFill?.classList.remove('is-running'); } else startCarouselAutoplay(); });
                const AUTOPLAY_DELAY = 4800;
                const TRANSITION_STYLE = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';

                function restartSlideProgressBar() {
                    if (!progressFill) return;
                    progressFill.classList.remove('is-running');
                    void progressFill.offsetWidth;
                    progressFill.classList.add('is-running');
                }

                if (carouselTrack && totalRealSlides > 0) {
                    // Clonar última diapositiva (06) al principio (posición visual 0)
                    // y primera diapositiva (01) al final (posición visual 7)
                    const firstClone = originalSlides[0].cloneNode(true);
                    const lastClone = originalSlides[totalRealSlides - 1].cloneNode(true);
                    firstClone.setAttribute('data-clone', 'first');
                    lastClone.setAttribute('data-clone', 'last');
                    firstClone.classList.remove('is-active');
                    lastClone.classList.remove('is-active');

                    carouselTrack.insertBefore(lastClone, originalSlides[0]);
                    carouselTrack.appendChild(firstClone);

                    const allSlides = Array.from(carouselTrack.querySelectorAll('.service-slide'));

                    function getRealIndex(vIdx) {
                        if (vIdx === 0) return totalRealSlides - 1;
                        if (vIdx === totalRealSlides + 1) return 0;
                        return vIdx - 1;
                    }

                    function updateSlideAndDotStates(vIdx) {
                        const activeRealIndex = getRealIndex(vIdx);

                        allSlides.forEach((slide, idx) => {
                            const slideRealIdx = parseInt(slide.getAttribute('data-slide-index'), 10);
                            const isCurrent = idx === vIdx || slideRealIdx === activeRealIndex;
                            slide.classList.toggle('is-active', isCurrent);
                        });

                        serviceDots.forEach((dot, idx) => {
                            dot.classList.toggle('is-active', idx === activeRealIndex);
                        });
                    }

                    function setTrackPositionInstant(vIdx) {
                        carouselTrack.style.transition = 'none';
                        carouselTrack.style.transform = `translate3d(-${vIdx * 100}%, 0, 0)`;
                        void carouselTrack.offsetWidth; // Forzar reflow para aplicar sin animación
                    }

                    function settleInfiniteLoopIfNeeded() {
                        if (transitionFallbackTimer) {
                            clearTimeout(transitionFallbackTimer);
                            transitionFallbackTimer = null;
                        }

                        if (visualIndex === totalRealSlides + 1) {
                            visualIndex = 1;
                            setTrackPositionInstant(visualIndex);
                            updateSlideAndDotStates(visualIndex);
                        } else if (visualIndex === 0) {
                            visualIndex = totalRealSlides;
                            setTrackPositionInstant(visualIndex);
                            updateSlideAndDotStates(visualIndex);
                        }
                        isTransitioning = false;
                    }

                    function moveToVisualSlide(targetVisualIndex) {
                        if (isTransitioning) {
                            // Si hay una transición en curso y estamos en un clon, asentamos al instante
                            if (visualIndex === totalRealSlides + 1 || visualIndex === 0) {
                                settleInfiniteLoopIfNeeded();
                            } else {
                                return;
                            }
                        }

                        isTransitioning = true;
                        visualIndex = Math.max(0, Math.min(totalRealSlides + 1, targetVisualIndex));

                        carouselTrack.style.transition = TRANSITION_STYLE;
                        carouselTrack.style.transform = `translate3d(-${visualIndex * 100}%, 0, 0)`;

                        updateSlideAndDotStates(visualIndex);
                        restartSlideProgressBar();

                        if (transitionFallbackTimer) clearTimeout(transitionFallbackTimer);
                        transitionFallbackTimer = setTimeout(settleInfiniteLoopIfNeeded, 720);
                    }

                    listen(carouselTrack, 'transitionend', (e) => {
                        if (e.target === carouselTrack && e.propertyName === 'transform') {
                            settleInfiniteLoopIfNeeded();
                        }
                    });

                    function startCarouselAutoplay() {
                        if (carouselInterval) clearInterval(carouselInterval);
                        if (carouselPaused) return;
                        restartSlideProgressBar();
                        carouselInterval = setInterval(() => {
                            if (pages.inicio && pages.inicio.classList.contains('hidden')) return;
                            moveToVisualSlide(visualIndex + 1);
                        }, AUTOPLAY_DELAY);
                    }

                    // Posicionar inicialmente en la diapositiva real 1 sin animación
                    setTrackPositionInstant(visualIndex);
                    updateSlideAndDotStates(visualIndex);

                    if (prevServiceBtn) {
                        listen(prevServiceBtn, 'click', () => {
                            moveToVisualSlide(visualIndex - 1);
                            startCarouselAutoplay();
                        });
                    }

                    if (nextServiceBtn) {
                        listen(nextServiceBtn, 'click', () => {
                            moveToVisualSlide(visualIndex + 1);
                            startCarouselAutoplay();
                        });
                    }

                    serviceDots.forEach(dot => {
                        listen(dot, 'click', () => {
                            const targetRealIdx = parseInt(dot.getAttribute('data-slide-target'), 10);
                            if (!isNaN(targetRealIdx)) {
                                moveToVisualSlide(targetRealIdx + 1);
                                startCarouselAutoplay();
                            }
                        });
                    });

                    // Navegación con flechas del teclado cuando la página Inicio está activa
                    listen(document, 'keydown', (e) => {
                        if (pages.inicio && pages.inicio.classList.contains('hidden')) return;
                        if (e.key === 'ArrowRight') {
                            moveToVisualSlide(visualIndex + 1);
                            startCarouselAutoplay();
                        } else if (e.key === 'ArrowLeft') {
                            moveToVisualSlide(visualIndex - 1);
                            startCarouselAutoplay();
                        }
                    });

                    if (carouselWrapper) {
                        let touchStartX = 0;
                        let touchEndX = 0;
                        listen(carouselWrapper, 'touchstart', (e) => {
                            touchStartX = e.changedTouches[0].screenX;
                        }, { passive: true });

                        listen(carouselWrapper, 'touchend', (e) => {
                            touchEndX = e.changedTouches[0].screenX;
                            const diff = touchStartX - touchEndX;
                            if (Math.abs(diff) > 45) {
                                if (diff > 0) {
                                    moveToVisualSlide(visualIndex + 1);
                                } else {
                                    moveToVisualSlide(visualIndex - 1);
                                }
                                startCarouselAutoplay();
                            }
                        }, { passive: true });
                    }

                    startCarouselAutoplay();
                }

                // -----------------------------------------------------------------
                // 4. MOTOR METODOLOGÍA A2U (100% VINCULADO AL SCROLL)
                // -----------------------------------------------------------------
                const diamonds = {
                    elderly: document.getElementById('diamond-elderly'),
                    hands: document.getElementById('diamond-hands'),
                    strategy: document.getElementById('diamond-strategy'),
                    glassSlate: document.getElementById('diamond-glass-slate'),
                    solidSteel: document.getElementById('diamond-solid-steel'),
                    accentLeft: document.getElementById('diamond-accent-left')
                };

                const bgLayers = {
                    waves: document.getElementById('bg-waves-svg'),
                    c1: document.getElementById('bg-circle-1'),
                    c2: document.getElementById('bg-circle-2'),
                    c3: document.getElementById('bg-circle-3'),
                    c4: document.getElementById('bg-circle-4')
                };

                const navbar = document.getElementById('navbar');

                let currentScrollY = window.scrollY;
                let targetScrollY = window.scrollY;

                let mouseX = 0;
                let mouseY = 0;
                let currentMouseX = 0;
                let currentMouseY = 0;

                listen(window, 'scroll', () => {
                    targetScrollY = window.scrollY;

                    if (navbar) {
                        if (targetScrollY > 40) {
                            navbar.classList.add('bg-white/75', 'backdrop-blur-md', 'shadow-sm', 'py-3');
                            navbar.classList.remove('py-4');
                        } else {
                            navbar.classList.remove('bg-white/75', 'backdrop-blur-md', 'shadow-sm', 'py-3');
                            navbar.classList.add('py-4');
                        }
                    }
                }, { passive: true });

                listen(window, 'mousemove', (e) => {
                    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
                    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
                }, { passive: true });

                const lerp = (start, end, factor) => start + (end - start) * factor;

                function animateScene() {
                    currentScrollY = lerp(currentScrollY, targetScrollY, 0.085);
                    currentMouseX = lerp(currentMouseX, mouseX, 0.06);
                    currentMouseY = lerp(currentMouseY, mouseY, 0.06);

                    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
                    const progress = Math.min(1, Math.max(0, currentScrollY / maxScroll));

                    if (bgLayers.waves) {
                        const waveY = -progress * 90;
                        const waveScale = 1 + progress * 0.05;
                        bgLayers.waves.style.transform = `translate3d(0, ${waveY}px, 0) scale(${waveScale})`;
                    }
                    if (bgLayers.c1) {
                        bgLayers.c1.style.transform = `translate3d(${currentMouseX * 14}px, ${progress * 110 + currentMouseY * 14}px, 0)`;
                    }
                    if (bgLayers.c2) {
                        bgLayers.c2.style.transform = `translate3d(${-currentMouseX * 18}px, ${-progress * 140 + currentMouseY * 18}px, 0)`;
                    }
                    if (bgLayers.c3) {
                        bgLayers.c3.style.transform = `translate3d(${currentMouseX * 12}px, ${-progress * 95 - currentMouseY * 12}px, 0)`;
                    }
                    if (bgLayers.c4) {
                        bgLayers.c4.style.transform = `translate3d(${-currentMouseX * 10}px, ${progress * 80}px, 0)`;
                    }

                    if (diamonds.elderly) {
                        const tx = -progress * 160 + currentMouseX * 16;
                        const ty = progress * 240 + currentMouseY * 16;
                        const rot = 45 - progress * 14;
                        const sc = 1 - progress * 0.08;
                        diamonds.elderly.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
                    }

                    if (diamonds.hands) {
                        const tx = -progress * 65 + currentMouseX * 22;
                        const ty = progress * 340 + currentMouseY * 22;
                        const rot = 45 + progress * 12;
                        const sc = 1 + progress * 0.06;
                        diamonds.hands.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
                    }

                    if (diamonds.strategy) {
                        const waveX = Math.sin(progress * Math.PI) * -280;
                        const tx = waveX + currentMouseX * 26;
                        const ty = progress * 180 + currentMouseY * 26;
                        const rot = 45 + progress * 18;
                        const sc = 1 + Math.sin(progress * Math.PI) * 0.1;
                        diamonds.strategy.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
                    }

                    if (diamonds.glassSlate) {
                        const tx = -progress * 230 - currentMouseX * 30;
                        const ty = progress * 290 - currentMouseY * 30;
                        const rot = 45 - progress * 25;
                        const sc = 1 + progress * 0.15;
                        diamonds.glassSlate.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
                    }

                    if (diamonds.solidSteel) {
                        const tx = -progress * 110 + currentMouseX * 18;
                        const ty = -progress * 160 + currentMouseY * 18;
                        const rot = 45 + progress * 16;
                        const sc = 1 - progress * 0.05;
                        diamonds.solidSteel.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
                    }

                    if (diamonds.accentLeft) {
                        const tx = progress * 140 + currentMouseX * 15;
                        const ty = -progress * 210 + currentMouseY * 15;
                        const rot = 45 + progress * 20;
                        diamonds.accentLeft.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
                    }

                    requestAnimationFrame(animateScene);
                }

                requestAnimationFrame(animateScene);

                // -----------------------------------------------------------------
                // 2. REVELADO SUAVE DE TARJETAS AL ENTRAR EN VIEWPORT
                // -----------------------------------------------------------------
                const revealElements = document.querySelectorAll('.reveal-up');
                const revealObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                        }
                    });
                }, { threshold: 0.12 });

                revealElements.forEach(el => revealObserver.observe(el));

                // -----------------------------------------------------------------
                // 3. MOTOR METODOLOGÍA A2U (100% VINCULADO AL SCROLL)
                // -----------------------------------------------------------------
                const scrollTrack = document.getElementById('methodology-scroll-track');
                const strokePath = document.getElementById('logo-progress-stroke');
                const fillShape = document.getElementById('logo-fill-shape');
                const pillarItems = document.querySelectorAll('.a2u-pillar-item');

                let updateMethodologyAnimation = null;

                if (scrollTrack && strokePath && fillShape) {
                    const pathLength = strokePath.getTotalLength();
                    strokePath.style.strokeDasharray = pathLength;
                    strokePath.style.strokeDashoffset = pathLength;

                    updateMethodologyAnimation = function() {
                        if (pages.inicio && pages.inicio.classList.contains('hidden')) return;
                        const rect = scrollTrack.getBoundingClientRect();
                        const scrollableDistance = rect.height - window.innerHeight;
                        if (scrollableDistance <= 0) return;

                        const scrolled = -rect.top;
                        const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));

                        // Trazado horario en azul marino
                        const drawOffset = pathLength * (1 - progress);
                        strokePath.style.strokeDashoffset = drawOffset;

                        // Relleno verde menta progresivo
                        fillShape.setAttribute('fill-opacity', (progress * 0.45).toFixed(2));

                        // Iluminar pilares y vértices según progreso
                        pillarItems.forEach((item) => {
                            const threshold = parseFloat(item.dataset.threshold);
                            const dotId = item.dataset.dot;
                            const dotEl = dotId ? document.getElementById(dotId) : null;

                            if (progress >= threshold) {
                                item.classList.add('is-colored');
                                if (dotEl) {
                                    dotEl.classList.add('is-reached');
                                    dotEl.setAttribute('r', '8.5');
                                }
                            } else {
                                item.classList.remove('is-colored');
                                if (dotEl) {
                                    dotEl.classList.remove('is-reached');
                                    dotEl.setAttribute('r', '7');
                                }
                            }
                        });
                    };

                    let methodTicking = false;
                    listen(window, 'scroll', () => {
                        if (!methodTicking) {
                            requestAnimationFrame(() => {
                                updateMethodologyAnimation();
                                methodTicking = false;
                            });
                            methodTicking = true;
                        }
                    }, { passive: true });

                    listen(window, 'resize', updateMethodologyAnimation);
                    updateMethodologyAnimation();
                }

                // -----------------------------------------------------------------
                // 4. SOPORTE TÁCTIL Y TECLADO PARA FLIP CARDS (PROYECTOS)
                // -----------------------------------------------------------------
                const flipCards = document.querySelectorAll('.flip-card');
                const mobileFlipMediaQuery = window.matchMedia('(max-width: 767px)');

                flipCards.forEach(card => {
                    listen(card, 'click', () => {
                        // Solo alternar con clic en versión mobile; en desktop gira únicamente con hover
                        if (mobileFlipMediaQuery.matches) {
                            card.classList.toggle('is-flipped');
                        }
                    });
                    listen(card, 'keydown', (e) => {
                        if (mobileFlipMediaQuery.matches && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            card.classList.toggle('is-flipped');
                        }
                    });
                });

                listen(mobileFlipMediaQuery, 'change', (e) => {
                    if (!e.matches) {
                        flipCards.forEach(card => card.classList.remove('is-flipped'));
                    }
                });

                // -----------------------------------------------------------------
                // 5. FORMULARIO DE CONTACTO UNIFICADO Y COPIA DE EMAIL AL PORTAPAPELES
                // -----------------------------------------------------------------
                const contactForm = document.getElementById('contact-form');
                const formFeedback = document.getElementById('form-feedback');
                const copyEmailBtn = document.getElementById('copy-email-btn');
                const copyFeedback = document.getElementById('copy-feedback');
                if (copyEmailBtn && copyFeedback) {
                    listen(copyEmailBtn, 'click', () => {
                        const emailText = 'info@alda2u.com';
                        const showCopiedFeedback = () => {
                            copyFeedback.classList.remove('hidden');
                            setTimeout(() => {
                                copyFeedback.classList.add('hidden');
                            }, 3500);
                        };

                        if (navigator.clipboard && window.isSecureContext) {
                            navigator.clipboard.writeText(emailText).then(showCopiedFeedback).catch(() => {
                                const tempInput = document.createElement('input');
                                tempInput.value = emailText;
                                document.body.appendChild(tempInput);
                                tempInput.select();
                                document.execCommand('copy');
                                document.body.removeChild(tempInput);
                                showCopiedFeedback();
                            });
                        } else {
                            const tempInput = document.createElement('input');
                            tempInput.value = emailText;
                            document.body.appendChild(tempInput);
                            tempInput.select();
                            document.execCommand('copy');
                            document.body.removeChild(tempInput);
                            showCopiedFeedback();
                        }
                    });
                }

                // -----------------------------------------------------------------
                // 6. MOTOR INTERACTIVO DE LÍNEA DE TIEMPO ("NUESTRO RECORRIDO")
                // -----------------------------------------------------------------
                // 6. MOTOR INTERACTIVO DE LÍNEA DE TIEMPO HORIZONTAL ("NUESTRO RECORRIDO")
                // -----------------------------------------------------------------
                const timelineScrollTrack = document.getElementById('nuestro-recorrido-scroll-track');
                const timelineScrollContainer = document.getElementById('timeline-horizontal-scroll');
                const timelineTrack = document.getElementById('interactive-timeline-track');
                const timelineRows = document.querySelectorAll('.timeline-row');
                const timelineProgressBar = document.getElementById('timeline-progress-bar');
                const timelinePrevBtn = document.getElementById('timeline-prev-btn');
                const timelineNextBtn = document.getElementById('timeline-next-btn');
                const timelineMobileCounter = document.getElementById('timeline-mobile-counter');
                const mobileTimelineMQ = window.matchMedia('(max-width: 767px)');
                let activeTimelineStep = 0;

                function applyTimelineProgress(progress) {
                    const total = timelineRows.length;
                    if (total === 0 || !timelineScrollContainer || !timelineTrack) return;

                    const clampedProgress = Math.max(0, Math.min(1, progress));
                    const isMobile = mobileTimelineMQ.matches;

                    if (isMobile) {
                        const stepIndex = Math.min(total - 1, Math.max(0, Math.round(clampedProgress * (total - 1))));
                        activeTimelineStep = stepIndex;
                        const containerWidth = timelineScrollContainer.clientWidth;
                        timelineTrack.style.transform = `translate3d(-${activeTimelineStep * containerWidth}px, 0, 0)`;

                        if (timelineProgressBar) {
                            const pct = total > 1 ? (activeTimelineStep / (total - 1)) * 100 : 100;
                            timelineProgressBar.style.width = `calc(${pct}% - 3rem)`;
                        }
                    } else {
                        const maxShift = Math.max(0, timelineTrack.scrollWidth - timelineScrollContainer.clientWidth);
                        timelineTrack.style.transform = `translate3d(-${clampedProgress * maxShift}px, 0, 0)`;

                        if (timelineProgressBar) {
                            timelineProgressBar.style.width = `calc(${clampedProgress * 100}% - 6rem)`;
                        }

                        const stepIndex = Math.min(total - 1, Math.round(clampedProgress * (total - 1)));
                        activeTimelineStep = stepIndex;
                    }

                    timelineRows.forEach((row, idx) => {
                        const card = row.querySelector('.timeline-step-card');
                        const node = row.querySelector('.timeline-node');
                        const connector = row.querySelector('.timeline-connector');
                        if (card) {
                            card.classList.toggle('is-active', idx === activeTimelineStep);
                        }
                        if (node) {
                            node.classList.toggle('is-active', idx === activeTimelineStep);
                            node.classList.toggle('is-passed', idx <= activeTimelineStep);
                        }
                        if (connector) {
                            connector.classList.toggle('bg-alda-navy', idx === activeTimelineStep);
                            connector.classList.toggle('bg-alda-mint', idx < activeTimelineStep);
                            connector.classList.toggle('bg-slate-300', idx > activeTimelineStep);
                        }
                    });

                    if (timelineMobileCounter) {
                        timelineMobileCounter.textContent = `${activeTimelineStep + 1} / ${total}`;
                    }

                    if (timelinePrevBtn) timelinePrevBtn.disabled = activeTimelineStep === 0;
                    if (timelineNextBtn) timelineNextBtn.disabled = activeTimelineStep === total - 1;
                }

                function setTimelineStep(stepIndex, shouldScroll = false) {
                    const total = timelineRows.length;
                    if (total === 0) return;
                    const targetStep = Math.max(0, Math.min(total - 1, stepIndex));
                    const targetProgress = total > 1 ? targetStep / (total - 1) : 0;

                    if (shouldScroll && timelineScrollTrack && !mobileTimelineMQ.matches) {
                        const trackTop = window.scrollY + timelineScrollTrack.getBoundingClientRect().top;
                        const scrollableDistance = timelineScrollTrack.offsetHeight - window.innerHeight;
                        if (scrollableDistance > 0) {
                            window.scrollTo({
                                top: trackTop + targetProgress * scrollableDistance,
                                behavior: 'smooth'
                            });
                            return;
                        }
                    }

                    applyTimelineProgress(targetProgress);
                }

                // Clic en flechas izquierda / derecha
                if (timelinePrevBtn) {
                    listen(timelinePrevBtn, 'click', () => {
                        setTimelineStep(activeTimelineStep - 1, true);
                    });
                }
                if (timelineNextBtn) {
                    listen(timelineNextBtn, 'click', () => {
                        setTimelineStep(activeTimelineStep + 1, true);
                    });
                }

                // Soporte táctil (swipe horizontal) en móvil para cambiar de año
                if (timelineScrollContainer) {
                    let tlTouchStartX = 0;
                    let tlTouchEndX = 0;
                    listen(timelineScrollContainer, 'touchstart', (e) => {
                        tlTouchStartX = e.changedTouches[0].screenX;
                    }, { passive: true });
                    listen(timelineScrollContainer, 'touchend', (e) => {
                        if (!mobileTimelineMQ.matches) return;
                        tlTouchEndX = e.changedTouches[0].screenX;
                        const diff = tlTouchStartX - tlTouchEndX;
                        if (Math.abs(diff) > 40) {
                            if (diff > 0) {
                                setTimelineStep(activeTimelineStep + 1, false);
                            } else {
                                setTimelineStep(activeTimelineStep - 1, false);
                            }
                        }
                    }, { passive: true });
                }

                // Clic o teclado en tarjetas y nodos de cada hito
                timelineRows.forEach((row, idx) => {
                    const card = row.querySelector('.timeline-step-card');
                    const node = row.querySelector('.timeline-node');
                    if (card) {
                        listen(card, 'click', () => setTimelineStep(idx, true));
                        listen(card, 'keydown', (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setTimelineStep(idx, true);
                            }
                        });
                    }
                    if (node) {
                        listen(node, 'click', () => setTimelineStep(idx, true));
                    }
                });

                // Sincronización continua del deslizamiento horizontal con el scroll vertical en escritorio
                function updateTimelineOnScroll() {
                    if (!timelineScrollTrack || !pages.nosotros || pages.nosotros.classList.contains('hidden')) return;
                    if (mobileTimelineMQ.matches) {
                        setTimelineStep(activeTimelineStep, false);
                        return;
                    }
                    const rect = timelineScrollTrack.getBoundingClientRect();
                    const scrollableDistance = rect.height - window.innerHeight;
                    if (scrollableDistance <= 0) return;

                    const scrolled = -rect.top;
                    const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
                    applyTimelineProgress(progress);
                }

                let timelineTicking = false;
                listen(window, 'scroll', () => {
                    if (!timelineTicking) {
                        requestAnimationFrame(() => {
                            updateTimelineOnScroll();
                            timelineTicking = false;
                        });
                        timelineTicking = true;
                    }
                }, { passive: true });

                listen(window, 'resize', updateTimelineOnScroll);

                // Inicializar estado de la línea de tiempo horizontal
                applyTimelineProgress(0);
                setTimelineStep(0, false);
                switchPage(currentPage);
                setLanguage(new URLSearchParams(window.location.search).get('lang') || 'es');
            } catch (error) {
                console.error('Error al inicializar alda2U:', error);
            }
        })();
    
})();