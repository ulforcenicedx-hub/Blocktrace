document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica para mostrar y ocultar los paneles ---
    const navItems = document.querySelectorAll('.nav-item');
    const panels = document.querySelectorAll('.panel');
    const closeButtons = document.querySelectorAll('.close-btn');

    navItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault();

            // Oculta todos los paneles
            panels.forEach(panel => {
                panel.classList.add('hidden');
            });

            // Muestra el panel correspondiente al botón clicado
            const panelId = item.getAttribute('data-panel');
            const targetPanel = document.getElementById(panelId);
            if (targetPanel) {
                targetPanel.classList.remove('hidden');
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.closest('.panel').classList.add('hidden');
        });
    });

    // --- Lógica del Chatbot ---
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');
    const chatbotMessagesContainer = document.querySelector('.chatbot-messages');

    // Base de conocimiento para el chatbot con todas las preguntas y respuestas
    const responses = {
        'quienes son los creadores de la pagina': 'Los creadores de la página son Renato, Helen, Forget, Ruben, Nayerly y Fernando, patrocinado por la Espol.',
        'que beneficios me trae blockchain para la trazabilidad de alimentos': 'Blockchain en la trazabilidad de alimentos te ofrece: mayor transparencia para el consumidor, reducción del riesgo de fraude, rápida identificación del origen de productos en caso de un retiro del mercado y una cadena de suministro más eficiente.',
        'es confiable?': 'Sí, blockchain es altamente confiable. La información una vez registrada es inmutable y está encriptada, lo que la hace muy segura. Su naturaleza descentralizada la protege de la manipulación.',
        'por que deberia usarlo?': 'Deberías usar blockchain para trazabilidad porque te permite generar confianza con tus clientes, garantizar la autenticidad de tus productos, optimizar tus procesos y obtener una ventaja competitiva en el mercado.',
        'hola': '¡Hola! ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre la trazabilidad, blockchain o su combinación.',
        'que es trazabilidad': 'La trazabilidad es la capacidad de seguir el rastro de un producto desde su origen hasta el consumidor.',
        'por que es importante la trazabilidad': 'Porque asegura confianza y seguridad en los alimentos.',
        'que significa trazabilidad alimentaria': 'Controlar cada etapa de la cadena de producción de un alimento.',
        'que datos se registran en la trazabilidad': 'Origen, transporte, almacenamiento, distribución y venta.',
        'que pasa si no hay trazabilidad': 'Se pierde control y confianza en el producto.',
        'como ayuda la trazabilidad al consumidor': 'Le permite saber de dónde viene y cómo se produjo lo que consume.',
        'es obligatoria la trazabilidad': 'En muchos países sí, por temas de salud y exportación.',
        'que relacion tiene con la seguridad alimentaria': 'Permite retirar rápidamente lotes contaminados y proteger la salud.',
        'que significa trazabilidad del campo a la mesa': 'Seguir el alimento desde su producción hasta el plato del consumidor.',
        'que industrias usan trazabilidad': 'Alimentos, farmacéutica, textil, logística y más.',
        'que es blockchain': 'Una base de datos en bloques, segura e inmutable.',
        'por que blockchain es diferente a otras bases de datos': 'Porque no se puede alterar ni borrar la información.',
        'que significa inmutable': 'Que los datos no se pueden cambiar ni manipular.',
        'blockchain esta centralizado': 'No, es una red distribuida entre muchos participantes.',
        'es seguro blockchain': 'Sí, porque los datos se encriptan y validan en red.',
        'que son los bloques en blockchain': 'Contenedores de información conectados en cadena.',
        'quien puede acceder a blockchain': 'Depende: puede ser público o privado según el sistema.',
        'que es un nodo en blockchain': 'Un ordenador que participa en la validación de la red.',
        'que ventajas tiene blockchain en alimentos': 'Evita fraudes, aumenta confianza y asegura transparencia.',
        'es caro implementar blockchain': 'Requiere inversión inicial, pero ahorra costos en control y auditorías.',
        'como funciona blockchain en la trazabilidad alimentaria': 'Registra cada etapa del producto en una cadena digital.',
        'que informacion se guarda en blockchain': 'Lugar de origen, productor, transporte, almacenamiento, distribución.',
        'que ventaja da blockchain al consumidor': 'Le permite escanear un QR y ver la historia del producto.',
        'por que blockchain es confiable en alimentos': 'Porque los datos no pueden alterarse después de ser registrados.',
        'como ayuda a identificar problemas de salud': 'Permite ubicar el lote exacto y retirarlo rápido del mercado.',
        'blockchain evita falsificacion de productos': 'Sí, porque asegura autenticidad y origen real.',
        'se puede usar blockchain en frutas': 'Sí, para rastrear desde la finca hasta el supermercado.',
        'y en carnes': 'Sí, para mostrar el origen del ganado y su procesamiento.',
        'sirve para exportaciones': 'Sí, porque países importadores exigen trazabilidad clara.',
        'me da confianza como consumidor': 'Sí, porque sabes qué comes y de dónde viene.',
        'hay ejemplos de blockchain en ecuador': 'Sí, como la leche TRÜ de El Ordeño.',
        'que hace el ordeno con blockchain': 'Permite rastrear la leche desde la vaca hasta el consumidor.',
        'que otro caso hay en ecuador': 'El camarón trazable de la Sustainable Shrimp Partnership (SSP).',
        'como funciona en el camaron ecuatoriano': 'Con IBM Food Trust se rastrea desde la granja hasta el plato.',
        'que beneficios trae a los productores ecuatorianos': 'Mayor confianza, acceso a mercados y valor agregado.',
        'que gana el consumidor ecuatoriano': 'Más transparencia y seguridad en lo que compra.',
        'que mercados exigen trazabilidad': 'EE. UU., Unión Europea y Asia.',
        'el gobierno ecuatoriano apoya estas iniciativas': 'Sí, sobre todo para productos de exportación.',
        'que otros alimentos podrian aplicar blockchain en ecuador': 'Banano, cacao, café y flores.',
        'esto ayuda a pequenos productores': 'Sí, porque pueden diferenciarse en mercados internacionales.',
        'por que deberia importarme la trazabilidad': 'Porque garantiza lo que comes y protege tu salud.',
        'como se que un producto tiene blockchain': 'Normalmente lleva un código QR en la etiqueta.',
        'que veo al escanear el codigo qr': 'Origen, productor, fechas, procesos y certificaciones.',
        'esto evita enganos al consumidor': 'Sí, porque muestra información real e inalterable.',
        'me asegura que un alimento es organico': 'Sí, si los datos de certificación se registran en blockchain.',
        'sirve para saber la frescura del producto': 'Sí, al mostrar fechas exactas de cosecha o empaque.',
        'ayuda a elegir mejor en el supermercado': 'Sí, porque puedes comparar orígenes y procesos.',
        'esto genera confianza en marcas locales': 'Sí, porque demuestran transparencia y calidad.',
        'puedo saber si un producto es ecuatoriano': 'Sí, la trazabilidad muestra país y lugar de origen.',
        'puedo compartir la informacion con otros': 'Sí, al escanear el código todos pueden acceder a los datos.',
        'como ayuda blockchain a los productores': 'Mejora la transparencia y abre mercados.',
        'les da mas valor a sus productos': 'Sí, porque los consumidores pagan más por confianza.',
        'ayuda a competir en exportacion': 'Sí, cumpliendo con estándares internacionales.',
        'que beneficio logistico tiene blockchain': 'Optimiza tiempos y reduce pérdidas en transporte.',
        'sirve en auditorias': 'Sí, porque los datos están guardados de forma segura.',
        'ayuda a mejorar la reputacion de una marca': 'Sí, mostrando responsabilidad y calidad.',
        'puede reducir costos en control de calidad': 'Sí, al automatizar registros y verificaciones.',
        'esto ayuda a pequenas cooperativas': 'Sí, porque pueden mostrar transparencia igual que grandes empresas.',
        'ayuda contra la competencia desleal': 'Sí, al probar autenticidad frente a falsificaciones.',
        'es util para certificaciones internacionales': 'Sí, facilita cumplir con normas de exportación.',
        'que dificultades hay en ecuador': 'Costos, capacitación y falta de estandarización.',
        'es caro implementar blockchain': 'Al inicio sí, pero se amortiza con el tiempo.',
        'todos los productores pueden usarlo': 'Sí, pero algunos necesitan apoyo tecnológico.',
        'que pasa si no lo aplico': 'Puedes quedar fuera de mercados exigentes.',
        'el consumidor siempre escanea los codigos': 'No todos, pero cada vez más personas lo hacen.',
        'que pasa si no todos los actores registran datos': 'La trazabilidad queda incompleta.',
        'se necesita internet en todo momento': 'Sí, para cargar y consultar la información.',
        'que pasa si los datos son falsos al inicio': 'Blockchain los guarda igual, por eso se necesita verificación.',
        'hay resistencia de productores': 'Sí, algunos temen costos y cambios en sus procesos.',
        'se necesita apoyo del gobierno': 'Sí, para normar y capacitar al sector.',
        'donde mas se usa blockchain en alimentos': 'En EE. UU., Europa, Asia y América Latina.',
        'que hace walmart con blockchain': 'Rastrea lechugas y mangos para evitar brotes de contaminación.',
        'en argentina como se usa': 'Para la trazabilidad de cítricos de exportación.',
        'en chile como se aplica': 'En el salmón para rastrear desde la crianza hasta el empaque.',
        'que pasa en brasil': 'Se aplica en la carne para exportación a Europa.',
        'en peru hay blockchain en alimentos': 'Sí, en café y cacao de exportación.',
        'que paises lideran en blockchain alimentario': 'China, Estados Unidos y Europa.',
        'esto es global o local': 'Es global, pero con aplicación local en cada país.',
        'se conecta con certificaciones como fair trade': 'Sí, los certificados pueden estar en blockchain.',
        'que tendencia global se ve': 'Más exigencia de trazabilidad y transparencia en alimentos.',
        'el futuro sera con blockchain en todos los alimentos': 'Probablemente sí, será un estándar global.',
        'podre saber todo de un alimento en mi celular': 'Sí, con un escaneo simple.',
        'esto cambiara como compramos comida': 'Sí, daremos más valor a la transparencia.',
        'blockchain ayuda a sostenibilidad': 'Sí, al mostrar prácticas responsables de producción.',
        'se podra rastrear huella de carbono': 'Sí, blockchain puede registrar impacto ambiental.',
        'esto ayuda contra el desperdicio de alimentos': 'Sí, al optimizar logística y tiempos de consumo.',
        'habra alianzas entre empresas y gobiernos': 'Sí, para estandarizar la trazabilidad.',
        'los consumidores exigiran mas trazabilidad': 'Sí, sobre todo en mercados jóvenes y urbanos.',
        'sera obligatorio en ecuador en el futuro': 'Probablemente sí, al alinearse con mercados internacionales.',
        'la inteligencia artificial se unira a blockchain': 'Sí, para analizar datos y mejorar la trazabilidad.',
        'como se si un producto tiene trazabilidad blockchain': 'Porque lo indica en su etiqueta con un código QR.',
        'necesito descargar una app especial': 'No, cualquier lector QR del celular funciona.',
        'puedo confiar en esa informacion': 'Sí, porque no se puede alterar.',
        'sirve en ferias locales': 'Sí, pequeños productores también pueden usarlo.',
        'puedo saber la fecha exacta de cosecha': 'Sí, si está registrada en blockchain.',
        'esto mejora la calidad de lo que compro': 'Sí, porque fomenta responsabilidad de productores.',
        'los supermercados en ecuador lo usan': 'Algunos, especialmente en productos de exportación.',
        'si hay un brote de intoxicacion, blockchain ayuda': 'Sí, rastrea el origen en minutos.',
        'esto encarece el producto': 'No necesariamente, pero aumenta su valor percibido.',
        'vale la pena como consumidor pedir trazabilidad': 'Sí, porque protege tu salud y fomenta transparencia.',
        'default': 'Lo siento, no entiendo esa pregunta. Por favor, hazme una pregunta sobre trazabilidad o blockchain.'
    };

    function addMessageToChat(message, type) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${type}-message`);
        messageElement.textContent = message;
        chatbotMessagesContainer.appendChild(messageElement);
        chatbotMessagesContainer.scrollTop = chatbotMessagesContainer.scrollHeight;
    }

    function handleChatbotResponse(input) {
        const cleanedInput = input.toLowerCase().trim();
        let response = responses['default'];

        for (const key in responses) {
            if (cleanedInput.includes(key)) {
                response = responses[key];
                break;
            }
        }

        setTimeout(() => {
            addMessageToChat(response, 'bot');
        }, 500);
    }

    chatbotSendBtn.addEventListener('click', () => {
        const input = chatbotInput.value;
        if (input.trim() === '') return;

        addMessageToChat(input, 'user');
        handleChatbotResponse(input);

        chatbotInput.value = '';
    });

    chatbotInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            chatbotSendBtn.click();
        }
    });
});