/* ==========================================================================
   @lordreynard v2 — 3D Interactive Canvas Globe, Macro Shock Simulator,
   Choreographed Motion, Cursor Spotlights, & ES/EN Live Switching
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Bilingual Dictionary (ES default / EN live switch)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      brandSub: "ECONOMISTA · GEOPOLÍTICA",
      navGlobe: "Radar 3D",
      navSim: "Simulador Macro",
      navDispatches: "Despachos",
      navFramework: "Tesis",
      navAdvisory: "Briefings",
      ctaSubscribe: "Suscribirse",
      heroKicker: "INTELIGENCIA MACROECONÓMICA & ESTRATEGIA SOBERANA",
      heroLine1: "Donde el capital",
      heroLine2: "choca con la <em>geografía</em>",
      heroLine3: "del poder global.",
      heroSub:
        "Análisis independiente de <strong>@lordreynard</strong>. Conectamos deuda soberana, liquidez monetaria, cuellos de botella energéticos y estrategia marítima para anticipar cambios de régimen antes que el consenso.",
      heroBtnSim: "Probar Simulador de Shocks",
      heroBtnRead: "Leer Despachos",
      kpi1: "DESPACHOS PUBLICADOS",
      kpi2: "ECONOMÍAS SOBERANAS",
      kpi3: "CORREDORES CRÍTICOS",
      globeTitle: "GLOBO GEOPOLÍTICO INTERACTIVO 3D",
      globeHint: "ARRASTRA PARA ROTAR",
      simKicker: "LABORATORIO INTERACTIVO · MODELO DE RÉGIMEN",
      simTitle: "Simulador de Shocks Geoeconómicos",
      simDesc:
        "Ajusta variables geopolíticas y fiscales o activa un escenario histórico para simular en tiempo real su impacto en la curva de tasas, inflación, oro y estrés soberano.",
      simPresetsLabel: "ESCENARIOS RÁPIDOS:",
      presetBase: "Base Multipolar 2026",
      presetHormuz: "Shock Energético Ormuz",
      presetTariffs: "Guerra Arancelaria +25%",
      presetFiscal: "Dominancia Fiscal G7",
      simInputsTitle: "VECTORES DE PRESIÓN",
      simReset: "REINICIAR",
      slEnergy: "Disrupción Energética & Rutas",
      slFiscal: "Déficit Fiscal & Emisión Soberana",
      slTrade: "Fragmentación Comercial & Aranceles",
      slMonetary: "Diversificación de Reservas / Desdolarización",
      simRegimeLabel: "RÉGIMEN DETECTADO",
      simCurveTitle: "CURVA SOBERANA PROYECTADA (US TREASURY VS BASE)",
      outCpi: "INFLACIÓN PROYECTADA",
      outGold: "ORO OBJETIVO (12M)",
      outSpread: "PENDIENTE 2s10s",
      outStress: "ÍNDICE DE ESTRÉS",
      dispKicker: "PUBLICACIONES SELECCIONADAS",
      dispTitle: "Despachos & Notas de Investigación",
      fAll: "Todos",
      fGeo: "Geopolítica",
      fMacro: "Macroeconomía",
      fEnergy: "Energía & Comercio",
      fMoney: "Orden Monetario",
      bentoKicker: "ARQUITECTURA ANALÍTICA",
      bentoTitle: "El Método @lordreynard",
      bentoDesc:
        "Los algoritmos arbitran titulares en milisegundos, pero rara vez descuentan fracturas lentas en balances fiscales, física energética y alianzas de seguridad.",
      b1Title: "Toda ambición geopolítica choca contra una restricción contable.",
      b1Body:
        "Analizamos calendarios de vencimiento de deuda, superávits por cuenta corriente y ahorro doméstico para distinguir qué potencias pueden financiar reindustrialización y defensa sin desanclar su moneda.",
      b2Title: "Geografía real antes que narrativa financiera.",
      b2Body:
        "Transformadores de red, cobre refinado, capacidad de licuefacción de GNL y primas marítimas de riesgo de guerra son los verdaderos indicadores adelantados de inflación estructural.",
      b3Title: "Rieles de liquidación y colateral neutral.",
      b3Body:
        "Seguimiento trimestral a bancos centrales, acumulación soberana de oro físico, líneas swap bilaterales y cómo la política industrial redefine el precio del capital a largo plazo.",
      bQuote:
        "En ciclos de transición hegemónica, el riesgo más caro no es la volatilidad de corto plazo: es extrapolar linealmente las reglas institucionales de la década anterior.",
      subKicker: "THE WEEKLY REYNARD BRIEF",
      subTitle: "Un despacho riguroso cada domingo. Cero ruido.",
      subLead:
        "Recibe tesis falsables sobre macroeconomía soberana, energía, tipos de cambio y tableros de riesgo geopolítico directamente en tu bandeja.",
      optWeekly: "Edición Dominical",
      optFlash: "Dominical + Alertas Flash",
      chipArchive: "Archivo Completo",
      advKicker: "CONFERENCIAS & COMITÉS DE INVERSIÓN",
      advTitle: "Solicitar Briefing Privado",
      lblName: "Nombre",
      lblEmail: "Email corporativo",
      lblType: "Tipo de sesión",
      lblScope: "Regiones o temas prioritarios",
      advBtn: "Enviar solicitud",
      footerNote:
        "Investigación independiente en economía y geopolítica. Contenido estrictamente informativo y analítico; no constituye asesoramiento financiero regulado.",
      backTop: "VOLVER ARRIBA ↑",
    },
    en: {
      brandSub: "ECONOMIST · GEOPOLITICS",
      navGlobe: "3D Radar",
      navSim: "Macro Simulator",
      navDispatches: "Dispatches",
      navFramework: "Theses",
      navAdvisory: "Briefings",
      ctaSubscribe: "Subscribe",
      heroKicker: "INDEPENDENT MACROECONOMIC & SOVEREIGN INTELLIGENCE",
      heroLine1: "Where capital",
      heroLine2: "collides with the <em>geography</em>",
      heroLine3: "of global power.",
      heroSub:
        "Independent research by <strong>@lordreynard</strong>. Connecting sovereign debt, monetary liquidity, energy chokepoints, and maritime strategy to anticipate regime shifts ahead of consensus.",
      heroBtnSim: "Launch Shock Simulator",
      heroBtnRead: "Read Dispatches",
      kpi1: "PUBLISHED DISPATCHES",
      kpi2: "SOVEREIGN ECONOMIES",
      kpi3: "CRITICAL CORRIDORS",
      globeTitle: "INTERACTIVE 3D GEOPOLITICAL GLOBE",
      globeHint: "DRAG TO ROTATE",
      simKicker: "INTERACTIVE LAB · REGIME ENGINE",
      simTitle: "Geoeconomic Shock Simulator",
      simDesc:
        "Tune geopolitical and fiscal pressure sliders—or trigger a real-world scenario—to simulate live shifts across the yield curve, inflation, gold, and sovereign stress.",
      simPresetsLabel: "QUICK SCENARIOS:",
      presetBase: "2026 Multipolar Base",
      presetHormuz: "Hormuz Energy Shock",
      presetTariffs: "Global Tariff Wave +25%",
      presetFiscal: "G7 Fiscal Dominance",
      simInputsTitle: "PRESSURE VECTORS",
      simReset: "RESET",
      slEnergy: "Energy & Maritime Disruption",
      slFiscal: "Fiscal Deficit & Sovereign Supply",
      slTrade: "Trade Fragmentation & Tariffs",
      slMonetary: "Reserve Diversification / De-dollarization",
      simRegimeLabel: "DETECTED REGIME",
      simCurveTitle: "PROJECTED SOVEREIGN CURVE (US TREASURY VS BASE)",
      outCpi: "PROJECTED CPI",
      outGold: "GOLD TARGET (12M)",
      outSpread: "2s10s SLOPE",
      outStress: "STRESS INDEX",
      dispKicker: "SELECTED PUBLICATIONS",
      dispTitle: "Dispatches & Research Notes",
      fAll: "All",
      fGeo: "Geopolitics",
      fMacro: "Macroeconomics",
      fEnergy: "Energy & Trade",
      fMoney: "Monetary Order",
      bentoKicker: "ANALYTICAL ARCHITECTURE",
      bentoTitle: "The @lordreynard Method",
      bentoDesc:
        "Algorithms arbitrage headlines in milliseconds, yet systematically misprice slow tectonic shifts in sovereign balance sheets, energy physics, and security alliances.",
      b1Title: "Every geopolitical ambition hits an accounting constraint.",
      b1Body:
        "We track debt rollover walls, current-account balances, and domestic savings pools to separate rhetoric from which states can fund rearmament and reindustrialization without currency fracture.",
      b2Title: "Physical geography before financial narrative.",
      b2Body:
        "Grid transformers, refined copper, LNG liquefaction trains, and marine war-risk underwriting schedules are the truest leading indicators of structural inflation.",
      b3Title: "Settlement rails and neutral collateral.",
      b3Body:
        "Quarterly tracking of central bank gold accumulation, bilateral swap networks, and how industrial statecraft reprices long-duration capital.",
      bQuote:
        "During hegemonic transitions, the costliest risk is not short-term volatility—it is linearly extrapolating the institutional rules of the prior decade.",
      subKicker: "THE WEEKLY REYNARD BRIEF",
      subTitle: "One disciplined briefing every Sunday. Zero noise.",
      subLead:
        "Receive falsifiable theses on sovereign macroeconomics, energy corridors, FX regimes, and geopolitical risk directly in your inbox.",
      optWeekly: "Sunday Edition",
      optFlash: "Sunday + Flash Alerts",
      chipArchive: "Full Archive",
      advKicker: "KEYNOTES & INVESTMENT COMMITTEES",
      advTitle: "Request a Private Briefing",
      lblName: "Full Name",
      lblEmail: "Work Email",
      lblType: "Session Format",
      lblScope: "Priority regions or themes",
      advBtn: "Send Inquiry",
      footerNote:
        "Independent research in economics and geopolitics. Strictly informational and analytical; does not constitute regulated investment advice.",
      backTop: "BACK TO TOP ↑",
    },
  };

  let currentLang = "es";

  /* ------------------------------------------------------------------------
     2. 3D Globe Regions + Trade Corridors
     ------------------------------------------------------------------------ */
  const REGIONS = {
    hormuz: {
      lat: 26.6,
      lon: 56.2,
      riskLevel: "high",
      riskEs: "RIESGO: ALTO · 84/100",
      riskEn: "RISK: HIGH · 84/100",
      coords: "26.6°N · 56.2°E",
      titleEs: "Estrecho de Ormuz y Tránsito Energético",
      titleEn: "Strait of Hormuz & Energy Transit",
      descEs:
        "El 21% del consumo global de petróleo líquido transita este cuello de botella. Los seguros marítimos de guerra reprecian tensiones semanas antes que la curva de futuros.",
      descEn:
        "21% of global liquid petroleum transits this chokepoint. Marine war-risk insurers reprice escalation weeks ahead of oil futures curves.",
      metrics: ["GNL QATAR: 20%", "PRIMA MARÍTIMA: +38%", "CAPACIDAD OPEC+: 4.2M b/d"],
    },
    taiwan: {
      lat: 23.7,
      lon: 121.0,
      riskLevel: "high",
      riskEs: "RIESGO: CRÍTICO · 88/100",
      riskEn: "RISK: CRITICAL · 88/100",
      coords: "23.7°N · 121.0°E",
      titleEs: "Indo-Pacífico: Silicio y Estrecho de Malaca",
      titleEn: "Indo-Pacific: Silicon & Malacca Chokepoint",
      descEs:
        "Más del 85% de la litografía avanzada y gran parte del tráfico de contenedores mundial convergen aquí, acelerando subsidios de relocalización y capex dual.",
      descEn:
        "Over 85% of leading-edge foundry capacity and core container lanes converge here, driving reshoring subsidies and dual supply-chain capex.",
      metrics: ["CHIPS <5nm: 88%", "FLETE ASIA-EU: +24%", "RESHORING CAPEX: RÉCORD"],
    },
    europe: {
      lat: 50.1,
      lon: 8.7,
      riskLevel: "mid",
      riskEs: "RIESGO: ELEVADO · 71/100",
      riskEn: "RISK: ELEVATED · 71/100",
      coords: "50.1°N · 8.7°E",
      titleEs: "Europa: Coste Energético y Rearme Industrial",
      titleEn: "Europe: Power Costs & Industrial Rearmament",
      descEs:
        "La brecha estructural de electricidad industrial frente a EE. UU. presiona la manufactura pesada mientras el gasto en defensa reabre el debate sobre emisión conjunta.",
      descEn:
        "Structural industrial power spreads versus the US pressure heavy manufacturing while defense commitments reopen joint European bond issuance.",
      metrics: ["SPREAD GAS EU/US: 3.1x", "DEFENSA PIB: >2.3%", "BCE NEUTRAL: 2.5%"],
    },
    americas: {
      lat: 38.9,
      lon: -77.0,
      riskLevel: "mid",
      riskEs: "RIESGO: ELEVADO · 74/100",
      riskEn: "RISK: ELEVATED · 74/100",
      coords: "38.9°N · 77.0°W",
      titleEs: "EE. UU.: Dominancia Fiscal y Arquitectura Arancelaria",
      titleEn: "US: Fiscal Dominance & Tariff Architecture",
      descEs:
        "Déficits primarios persistentes por encima del 6% del PIB y refinanciación corta en letras del Tesoro vuelven a la curva larga hipersensible a las subastas trimestrales.",
      descEn:
        "Persistent >6% fiscal deficits and front-loaded T-bill issuance make long-end term premia hypersensitive to quarterly Treasury refundings.",
      metrics: ["DÉFICIT/PIB: 6.4%", "INTERESES > DEFENSA", "NEARSHORING T-MEC"],
    },
    latam: {
      lat: -23.5,
      lon: -68.0,
      riskLevel: "low",
      riskEs: "RIESGO: OPORTUNIDAD · 56/100",
      riskEn: "RISK: WATCH · 56/100",
      coords: "23.5°S · 68.0°W",
      titleEs: "Cono Sur: Triángulo del Litio, Cobre y Agro-Poder",
      titleEn: "Southern Cone: Lithium Triangle, Copper & Agro-Power",
      descEs:
        "La electrificación global y los centros de datos de IA devuelven poder de negociación a Chile, Perú, Brasil y Argentina mediante contratos estatales de largo plazo.",
      descEn:
        "Global electrification and AI data-center power loads restore bargaining leverage to Chile, Peru, Brazil, and Argentina via sovereign offtake deals.",
      metrics: ["COBRE MUNDIAL: 40%", "LITIO RESERVAS: 55%", "SUPERÁVIT CALÓRICO"],
    },
  };

  const ARCS = [
    ["americas", "europe"],
    ["europe", "hormuz"],
    ["hormuz", "taiwan"],
    ["latam", "taiwan"],
    ["americas", "latam"],
  ];

  /* ------------------------------------------------------------------------
     3. Dispatches Data (Rich Analytical Content)
     ------------------------------------------------------------------------ */
  const DISPATCHES = [
    {
      id: "dominancia-fiscal-gravedad-soberana",
      featured: true,
      category: "macro",
      catEs: "MACROECONOMÍA",
      catEn: "MACROECONOMICS",
      date: "DIC 2026",
      readTime: "8 MIN",
      titleEs: "El retorno silencioso de la dominancia fiscal y la gravedad de la deuda soberana",
      titleEn: "The Quiet Return of Fiscal Dominance and Sovereign Debt Gravity",
      excerptEs:
        "Cuando el pago de intereses supera el presupuesto de defensa en las principales economías del G7, los bancos centrales dejan de operar en el vacío. Cómo el muro de refinanciación reescribe la función de reacción monetaria.",
      excerptEn:
        "When net interest outlays surpass defense budgets across G7 economies, central banks cease operating in isolation. How debt maturity walls are rewriting monetary reaction functions.",
      takeawaysEs: [
        "El acortamiento de la duración del Tesoro amplifica el impacto fiscal de cada subida de tipos.",
        "Política industrial, transición energética y rearme fijan déficits primarios estructurales hasta 2030.",
        "Pendientes más pronunciadas y activos reales actúan como válvulas de escape cuando el crecimiento nominal queda atrás.",
      ],
      takeawaysEn: [
        "Shortened Treasury issuance profiles amplify fiscal sensitivity to policy rates.",
        "Industrial policy and defense rearmament lock in higher structural deficits through 2030.",
        "Steeper curves and real assets remain the main release valves when nominal growth lags debt service.",
      ],
      proseEs: [
        "Durante casi tres décadas tras el fin de la Guerra Fría, la ortodoxia macroeconómica descansó sobre una frontera institucional nítida: los ministerios de Hacienda gestionaban presupuestos bajo disciplina de mercado, mientras bancos centrales independientes anclaban la inflación mediante tipos a corto plazo.",
        "Esa frontera se está diluyendo a plena vista. En las economías avanzadas, las ratios de deuda sobre PIB rozan máximos en tiempos de paz justo cuando el envejecimiento demográfico, la modernización de redes eléctricas y el rearme estratégico exigen compromisos fiscales billonarios.",
        "Bajo esta aritmética, cada 100 puntos básicos adicionales en el coste de financiación se trasladan con rapidez al déficit público. Los bancos centrales conservan el vocabulario de metas de inflación, pero sus operaciones de balance, recompras de deuda y normas de liquidez bancaria responden cada vez más a un segundo mandato implícito: evitar la dislocación del mercado de bonos soberanos.",
        "La conclusión estratégica es directa: ningún análisis macro de largo plazo puede tratar ya la trayectoria fiscal como ruido de fondo. La solvencia soberana —y la coalición política capaz de financiarla— vuelve a ser el motor principal de las divisas, el oro y las primas por plazo.",
      ],
      proseEn: [
        "For nearly three decades after the Cold War, macroeconomic orthodoxy relied on a clean boundary: finance ministries managed budgets under market discipline while independent central banks anchored inflation.",
        "That boundary is visibly thinning. Across G7 economies, public debt-to-GDP sits near peacetime highs precisely as aging demographics, grid upgrades, and defense rearmament demand multi-trillion commitments.",
        "Every 100bps increase in borrowing costs now feeds directly into debt-service ratios. Central bankers retain inflation-targeting language, yet balance-sheet tools increasingly serve a second implicit mandate: keeping sovereign bond markets orderly.",
        "Sovereign solvency arithmetic—and the political coalition required to fund it—is once again the primary driver of currencies, gold, and long-end term premia.",
      ],
    },
    {
      id: "logica-estrechos-seguros-maritimos",
      featured: false,
      category: "geopolitics",
      catEs: "GEOPOLÍTICA",
      catEn: "GEOPOLITICS",
      date: "DIC 2026",
      readTime: "6 MIN",
      titleEs: "Lógica de estrechos: seguros marítimos, chokepoints e inflación de oferta",
      titleEn: "Strait Logic: Maritime Insurance, Chokepoints, and Supply Inflation",
      excerptEs:
        "Los shocks geopolíticos rara vez aparecen primero en comunicados diplomáticos: emergen en las primas de riesgo de guerra de Lloyd's, desvíos por el Cabo y tensión de capital circulante.",
      excerptEn:
        "Geopolitical shocks rarely show up first in diplomatic cables—they surface in war-risk underwriting premia, Cape rerouting, and working-capital squeezes.",
      takeawaysEs: [
        "Los aseguradores marítimos reprecian escaladas regionales semanas antes que los índices bursátiles.",
        "Los desvíos prolongados absorben tonelaje global y generan rebrotes cíclicos de inflación de bienes.",
      ],
      takeawaysEn: [
        "Marine insurers reprice geopolitical risk weeks faster than equity indices.",
        "Longer voyages absorb global container capacity, triggering recurring goods-inflation pulses.",
      ],
      proseEs: [
        "Cerca del ochenta por ciento del comercio mundial en volumen navega por mar, concentrándose en cinco pasos críticos: Ormuz, Bab el-Mandeb, Suez, Malaca y Panamá.",
        "Porque la industria global optimizó durante cuatro décadas inventarios just-in-time, cualquier alargamiento de 12 a 16 días en tránsito obliga a duplicar inventarios de seguridad. Ese capital inmovilizado actúa como un impuesto silencioso sobre márgenes y precios finales.",
        "Monitorizar primas de riesgo de guerra, telemetría AIS de buques y congestión portuaria aporta una señal adelantada superior a las encuestas tradicionales de manufactura.",
      ],
      proseEn: [
        "Roughly 80% of global merchandise trade by volume moves by sea across five narrow chokepoints: Hormuz, Bab el-Mandeb, Suez, Malacca, and Panama.",
        "Because global manufacturing optimized for just-in-time inventory, even a two-week transit delay forces buffer-stock expansion—acting as a quiet tax on margins and core goods inflation.",
      ],
    },
    {
      id: "oro-rieles-liquidacion-bancos-centrales",
      featured: false,
      category: "monetary",
      catEs: "ORDEN MONETARIO",
      catEn: "MONETARY ORDER",
      date: "NOV 2026",
      readTime: "7 MIN",
      titleEs: "Oro, rieles de liquidación y el nuevo manual de reservas centrales",
      titleEn: "Gold, Settlement Rails, and the Post-Reserve Central Bank Playbook",
      excerptEs:
        "El dólar sigue sin rival en profundidad de facturación, pero los gestores de reservas diversifican sistemáticamente sus superávits marginales hacia colateral soberano neutral.",
      excerptEn:
        "The dollar remains unmatched in invoicing depth, yet reserve managers quietly diversify marginal surpluses into neutral collateral and bilateral settlement corridors.",
      takeawaysEs: [
        "La diversificación de reservas opera en el flujo marginal, no mediante liquidaciones abruptas de stock.",
        "La compra física de oro responde a prima de neutralidad geopolítica más que a regresiones de tipos reales.",
      ],
      takeawaysEn: [
        "Reserve diversification is incremental—centered on marginal surpluses rather than binary liquidation.",
        "Physical gold accumulation reflects geopolitical neutrality more than short-term real yields.",
      ],
      proseEs: [
        "El debate sobre la desdolarización suele caer en falsos binarismos. Ninguna divisa rival iguala hoy la profundidad del mercado de Treasuries ni la red offshore del eurodólar.",
        "Sin embargo, el comportamiento marginal de los bancos centrales emergentes cambió estructuralmente: acumulación récord de oro custodiado localmente, acuerdos swap bilaterales y liquidación de materias primas en divisas regionales.",
        "El resultado no es el colapso del dólar, sino una jerarquía de colateral multipolar donde los activos sin riesgo de contraparte soberana disfrutan de una demanda estructural sostenida.",
      ],
      proseEn: [
        "De-dollarization debates suffer from false binaries. No rival currency matches Treasury depth or Eurodollar credit creation overnight.",
        "Yet marginal sovereign behavior has permanently shifted toward domestically custodied gold and bilateral settlement rails—creating a multipolar collateral hierarchy.",
      ],
    },
    {
      id: "europa-encrucijada-industrial-energia",
      featured: false,
      category: "energy",
      catEs: "ENERGÍA & COMERCIO",
      catEn: "ENERGY & TRADE",
      date: "NOV 2026",
      readTime: "6 MIN",
      titleEs: "La encrucijada industrial europea: energía base, defensa y fuga de capex",
      titleEn: "Europe's Industrial Crossroads: Baseload Power, Defense, and Capex Flight",
      excerptEs:
        "Sustituir gas por ducto con GNL global resolvió la emergencia inmediata, pero dejó a la industria química y metalúrgica frente a una brecha competitiva estructural.",
      excerptEn:
        "Replacing pipeline gas with global LNG solved an acute crisis—but left heavy industry confronting a structural competitiveness spread.",
      takeawaysEs: [
        "El diferencial eléctrico industrial entre Europa y EE. UU. decide dónde se invierte el próximo ciclo químico.",
        "La defensa europea puede ofrecer piso industrial solo si se aceleran permisos de red y generación firme.",
      ],
      takeawaysEn: [
        "Industrial electricity spreads between Europe and North America dictate where next-cycle capex lands.",
        "Joint defense procurement offers an industrial floor only if grid permitting accelerates.",
      ],
      proseEs: [
        "Europa superó el shock energético agudo mejor de lo previsto ampliando terminales de regasificación y reduciendo demanda invernal.",
        "El reto profundo es el coste marginal estructural de electricidad firme frente a Norteamérica y Asia. Revertir la desindustrialización exige alinear red de transmisión, generación base pragmática y unión real de mercados de capitales.",
      ],
      proseEn: [
        "Europe navigated the acute energy shock far better than feared by expanding LNG terminals.",
        "The deeper challenge is structural baseload power spreads—requiring aligned grid transmission, pragmatic nuclear/baseload generation, and deeper capital markets.",
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     4. Duplicate Marquee Content for Seamless Infinite Loop
     ------------------------------------------------------------------------ */
  const marqueeContent = document.getElementById("marquee-content");
  if (marqueeContent) {
    marqueeContent.innerHTML += marqueeContent.innerHTML;
  }

  /* ------------------------------------------------------------------------
     5. Interactive 3D Rotating Canvas Globe (Pure 60FPS Math Projection)
     ------------------------------------------------------------------------ */
  const globeCanvas = document.getElementById("globe-canvas");
  const ctx = globeCanvas.getContext("2d");

  // Fibonacci sphere surface points + subtle continent density mask
  const SPHERE_POINTS = [];
  const N_DOTS = 680;
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N_DOTS; i++) {
    const y = 1 - (i / (N_DOTS - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = GOLDEN_ANGLE * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    // Pseudo-landmass weighting for realistic continent silhouette feel
    const lat = Math.asin(y) * (180 / Math.PI);
    const lon = Math.atan2(z, x) * (180 / Math.PI);
    const landCluster =
      Math.sin(lon * 0.045 + 0.6) * Math.cos(lat * 0.055) +
      Math.cos(lon * 0.08 - lat * 0.04) * 0.55;
    SPHERE_POINTS.push({ x, y, z, isLand: landCluster > 0.12 });
  }

  function latLonToVec3(latDeg, lonDeg) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    return {
      x: Math.cos(lat) * Math.cos(lon),
      y: Math.sin(lat),
      z: Math.cos(lat) * Math.sin(lon),
    };
  }

  let rotY = -1.1; // longitude rotation
  let rotX = 0.28; // latitude tilt
  let targetRotY = null;
  let targetRotX = null;
  let velY = 0.0028;
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let activeRegionKey = "hormuz";
  let pulsePhase = 0;

  function focusGlobeOn(regionKey) {
    const r = REGIONS[regionKey];
    if (!r) return;
    activeRegionKey = regionKey;
    // Rotate sphere so region points cleanly toward viewer (+Z)
    const lonRad = (r.lon * Math.PI) / 180;
    const latRad = (r.lat * Math.PI) / 180;
    targetRotY = Math.PI / 2 - lonRad;
    targetRotX = latRad * 0.72;
    velY = 0;
    updateDossierUI(regionKey);
  }

  function rotatePoint(p, rx, ry) {
    // Rotate around Y
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;
    // Rotate around X
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  function drawGlobe() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = globeCanvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (globeCanvas.width !== targetW || globeCanvas.height !== targetH) {
        globeCanvas.width = targetW;
        globeCanvas.height = targetH;
      }
    }

    const w = globeCanvas.width;
    const h = globeCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.42;

    ctx.clearRect(0, 0, w, h);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const goldColor = isLight ? "154, 111, 29" : "214, 178, 110";
    const crimsonColor = isLight ? "184, 45, 43" : "224, 70, 63";
    const baseInk = isLight ? "20, 24, 31" : "243, 239, 230";

    // Smooth camera interpolation toward selected region
    if (!isDragging && targetRotY !== null) {
      // Shortest angular distance
      let diffY = targetRotY - rotY;
      while (diffY > Math.PI) diffY -= Math.PI * 2;
      while (diffY < -Math.PI) diffY += Math.PI * 2;
      rotY += diffY * 0.065;
      rotX += (targetRotX - rotX) * 0.065;
      if (Math.abs(diffY) < 0.008 && Math.abs(targetRotX - rotX) < 0.008) {
        targetRotY = null;
        velY = 0.0022;
      }
    } else if (!isDragging) {
      rotY += velY;
      velY = velY * 0.985 + 0.0024 * 0.015;
    }

    pulsePhase += 0.032;

    // 1. Atmospheric outer sphere rim
    const rimGrad = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.15);
    rimGrad.addColorStop(0, `rgba(${goldColor}, 0.04)`);
    rimGrad.addColorStop(0.75, `rgba(${goldColor}, 0.11)`);
    rimGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Sphere outline
    ctx.strokeStyle = `rgba(${goldColor}, 0.28)`;
    ctx.lineWidth = 1.2 * dpr;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Render Fibonacci dot matrix
    for (let i = 0; i < SPHERE_POINTS.length; i++) {
      const pt = SPHERE_POINTS[i];
      const rp = rotatePoint(pt, rotX, rotY);
      if (rp.z < -0.22) continue;
      const depth = (rp.z + 1) / 2;
      const px = cx + rp.x * R;
      const py = cy - rp.y * R;
      const radius = (pt.isLand ? 1.55 : 0.85) * dpr * (0.55 + depth * 0.65);
      const alpha = pt.isLand ? 0.16 + depth * 0.55 : 0.05 + depth * 0.16;

      ctx.fillStyle = pt.isLand
        ? `rgba(${goldColor}, ${alpha.toFixed(3)})`
        : `rgba(${baseInk}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Render Elevated Great-Circle Trade Corridors + Animated Data Packets
    ARCS.forEach(([fromKey, toKey], arcIdx) => {
      const a = latLonToVec3(REGIONS[fromKey].lat, REGIONS[fromKey].lon);
      const b = latLonToVec3(REGIONS[toKey].lat, REGIONS[toKey].lon);
      const steps = 28;
      ctx.beginPath();
      let started = false;
      const packetT = (pulsePhase * 0.18 + arcIdx * 0.23) % 1;
      let packetPos = null;

      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        // Linear interpolation normalized to sphere + altitude bump
        let ix = a.x * (1 - t) + b.x * t;
        let iy = a.y * (1 - t) + b.y * t;
        let iz = a.z * (1 - t) + b.z * t;
        const len = Math.hypot(ix, iy, iz) || 1;
        const lift = 1 + Math.sin(t * Math.PI) * 0.16;
        ix = (ix / len) * lift;
        iy = (iy / len) * lift;
        iz = (iz / len) * lift;

        const rp = rotatePoint({ x: ix, y: iy, z: iz }, rotX, rotY);
        const px = cx + rp.x * R;
        const py = cy - rp.y * R;

        if (rp.z > -0.08) {
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
          if (Math.abs(t - packetT) < 0.03) {
            packetPos = { px, py, z: rp.z };
          }
        } else {
          started = false;
        }
      }

      ctx.strokeStyle = `rgba(${goldColor}, 0.36)`;
      ctx.lineWidth = 1.25 * dpr;
      ctx.stroke();

      if (packetPos && packetPos.z > 0) {
        ctx.fillStyle = `rgba(${crimsonColor}, 0.95)`;
        ctx.beginPath();
        ctx.arc(packetPos.px, packetPos.py, 2.8 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // 4. Render Interactive Flashpoint Beacons
    Object.entries(REGIONS).forEach(([key, reg]) => {
      const vec = latLonToVec3(reg.lat, reg.lon);
      const rp = rotatePoint(vec, rotX, rotY);
      if (rp.z < -0.05) return;

      const px = cx + rp.x * R;
      const py = cy - rp.y * R;
      const isActive = key === activeRegionKey;
      const ringRadius = (isActive ? 9 + Math.sin(pulsePhase * 1.8) * 4.5 : 6) * dpr;

      // Halo
      ctx.strokeStyle = isActive
        ? `rgba(${crimsonColor}, 0.75)`
        : `rgba(${goldColor}, 0.5)`;
      ctx.lineWidth = (isActive ? 1.8 : 1.1) * dpr;
      ctx.beginPath();
      ctx.arc(px, py, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Core dot
      ctx.fillStyle = isActive
        ? `rgba(${crimsonColor}, 1)`
        : `rgba(${goldColor}, 0.95)`;
      ctx.beginPath();
      ctx.arc(px, py, (isActive ? 4.4 : 3.2) * dpr, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(drawGlobe);
  }

  // Pointer drag interaction for 3D globe
  globeCanvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    targetRotY = null;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    globeCanvas.setPointerCapture(e.pointerId);
  });

  globeCanvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    rotY += dx * 0.008;
    rotX = Math.max(-0.95, Math.min(0.95, rotX + dy * 0.006));
    velY = dx * 0.0012;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  });

  globeCanvas.addEventListener("pointerup", () => {
    isDragging = false;
  });

  globeCanvas.addEventListener("pointercancel", () => {
    isDragging = false;
  });

  // Dossier UI sync
  const dossierRisk = document.getElementById("dossier-risk");
  const dossierCoords = document.getElementById("dossier-coords");
  const dossierTitle = document.getElementById("dossier-title");
  const dossierDesc = document.getElementById("dossier-desc");
  const dossierMetrics = document.getElementById("dossier-metrics");
  const theatrePills = document.querySelectorAll(".theatre-pill");

  function updateDossierUI(key) {
    const r = REGIONS[key];
    if (!r) return;
    theatrePills.forEach((p) => {
      const active = p.dataset.region === key;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });

    dossierRisk.textContent = currentLang === "en" ? r.riskEn : r.riskEs;
    dossierRisk.className =
      r.riskLevel === "high"
        ? "risk-chip risk-chip--high"
        : r.riskLevel === "low"
        ? "risk-chip risk-chip--low"
        : "risk-chip";
    dossierCoords.textContent = r.coords;
    dossierTitle.textContent = currentLang === "en" ? r.titleEn : r.titleEs;
    dossierDesc.textContent = currentLang === "en" ? r.descEn : r.descEs;
    dossierMetrics.innerHTML = r.metrics.map((m) => `<span>${m}</span>`).join("");
  }

  theatrePills.forEach((pill) => {
    pill.addEventListener("click", () => focusGlobeOn(pill.dataset.region));
  });

  /* ------------------------------------------------------------------------
     6. Geoeconomic Shock Simulator (Live Yield Curve SVG + Macro Engine)
     ------------------------------------------------------------------------ */
  const slEnergy = document.getElementById("sl-energy");
  const slFiscal = document.getElementById("sl-fiscal");
  const slTrade = document.getElementById("sl-trade");
  const slMonetary = document.getElementById("sl-monetary");

  const valEnergy = document.getElementById("val-energy");
  const valFiscal = document.getElementById("val-fiscal");
  const valTrade = document.getElementById("val-trade");
  const valMonetary = document.getElementById("val-monetary");

  const outCpi = document.getElementById("out-cpi");
  const outGold = document.getElementById("out-gold");
  const outSpread = document.getElementById("out-spread");
  const outStress = document.getElementById("out-stress");

  const barCpi = document.getElementById("bar-cpi");
  const barGold = document.getElementById("bar-gold");
  const barSpread = document.getElementById("bar-spread");
  const barStress = document.getElementById("bar-stress");

  const simRegimeBadge = document.getElementById("sim-regime-badge");
  const simVerdict = document.getElementById("sim-verdict");

  const curveBaseEl = document.getElementById("curve-base");
  const curveSimEl = document.getElementById("curve-sim");
  const curveFillEl = document.getElementById("curve-fill");
  const curveDotsEl = document.getElementById("curve-dots");

  const PRESETS = {
    baseline: { energy: 45, fiscal: 62, trade: 54, monetary: 48 },
    hormuz: { energy: 92, fiscal: 68, trade: 78, monetary: 64 },
    tariffs: { energy: 58, fiscal: 72, trade: 94, monetary: 75 },
    fiscal: { energy: 42, fiscal: 95, trade: 60, monetary: 84 },
  };

  const BASE_YIELDS = [4.15, 3.92, 4.05, 4.28, 4.58];
  const TENOR_X = [56, 156, 266, 392, 520];

  function yieldToY(yVal) {
    // Maps 2.0% -> 164px, 6.5% -> 26px
    const clamped = Math.max(1.8, Math.min(6.8, yVal));
    return 164 - ((clamped - 2.0) / 4.5) * 138;
  }

  function buildSmoothPath(points) {
    let d = `M ${points[0].x} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = (p0.x + p1.x) / 2;
      d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x} ${p1.y.toFixed(1)}`;
    }
    return d;
  }

  // Render static baseline dashed curve once
  const basePts = BASE_YIELDS.map((v, i) => ({ x: TENOR_X[i], y: yieldToY(v) }));
  curveBaseEl.setAttribute("d", buildSmoothPath(basePts));

  function updateSimulator() {
    const e = Number(slEnergy.value);
    const f = Number(slFiscal.value);
    const t = Number(slTrade.value);
    const m = Number(slMonetary.value);

    valEnergy.textContent = e;
    valFiscal.textContent = f;
    valTrade.textContent = t;
    valMonetary.textContent = m;

    // Econometric-inspired illustrative macro transmission model
    const cpi = 1.9 + e * 0.022 + t * 0.015 + f * 0.008;
    const gold = Math.round(2380 + m * 6.2 + f * 4.4 + e * 3.1 + t * 1.8);
    const stress = Math.round(e * 0.3 + f * 0.28 + t * 0.24 + m * 0.18);

    // Simulated yield curve tenors (3M, 2Y, 5Y, 10Y, 30Y)
    const y3m = 3.55 + e * 0.008 + t * 0.006;
    const y2y = 3.45 + e * 0.011 + t * 0.009 + f * 0.004;
    const y5y = 3.52 + e * 0.01 + t * 0.009 + f * 0.011 + m * 0.004;
    const y10y = 3.6 + e * 0.009 + t * 0.008 + f * 0.018 + m * 0.009;
    const y30y = 3.8 + e * 0.007 + t * 0.007 + f * 0.024 + m * 0.013;
    const simYields = [y3m, y2y, y5y, y10y, y30y];
    const spreadBps = Math.round((y10y - y2y) * 100);

    // Update SVG curve
    const pts = simYields.map((v, i) => ({ x: TENOR_X[i], y: yieldToY(v) }));
    const strokeD = buildSmoothPath(pts);
    curveSimEl.setAttribute("d", strokeD);
    curveFillEl.setAttribute("d", `${strokeD} L ${TENOR_X[4]} 176 L ${TENOR_X[0]} 176 Z`);

    curveDotsEl.innerHTML = pts
      .map(
        (pt, i) => `
        <g>
          <circle cx="${pt.x}" cy="${pt.y.toFixed(1)}" r="4.5" fill="var(--gold-bright)" stroke="var(--bg)" stroke-width="2" />
          <text x="${pt.x}" y="${(pt.y - 11).toFixed(1)}" text-anchor="middle" fill="var(--gold)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">${simYields[i].toFixed(2)}%</text>
        </g>`
      )
      .join("");

    // Update gauges
    outCpi.textContent = `${cpi.toFixed(1)}%`;
    outGold.textContent = `$${gold.toLocaleString("en-US")}`;
    outSpread.textContent = `${spreadBps >= 0 ? "+" : ""}${spreadBps} bps`;
    outStress.textContent = `${stress} / 100`;

    barCpi.style.width = `${Math.min(100, (cpi / 6.5) * 100)}%`;
    barGold.style.width = `${Math.min(100, ((gold - 2200) / 1600) * 100)}%`;
    barSpread.style.width = `${Math.min(100, Math.max(10, ((spreadBps + 40) / 180) * 100))}%`;
    barStress.style.width = `${stress}%`;

    // Regime classification & strategic verdict
    let regimeEs = "REFLACIÓN ESTRATÉGICA";
    let regimeEn = "STRATEGIC REFLATION";
    let chipClass = "risk-chip";
    let verdictEs =
      "Presión moderada sobre cadenas de suministro y déficits persistentes sostienen primas por plazo elevadas; ventaja relativa en activos reales, energía y liquidez corta.";
    let verdictEn =
      "Moderate supply-chain friction and persistent deficits keep term premia elevated; relative edge in real assets, energy, and short-duration liquidity.";

    if (e >= 75 && t >= 65) {
      regimeEs = "ESTANFLACIÓN GEOPOLÍTICA";
      regimeEn = "GEOPOLITICAL STAGFLATION";
      chipClass = "risk-chip risk-chip--high";
      verdictEs =
        "Shock severo de oferta energética y aranceles comprime márgenes corporativos mientras impide recortes agresivos de tipos. Prioridad absoluta: cobertura en commodities, oro físico y balance soberano defensivo.";
      verdictEn =
        "Severe energy and tariff supply shocks squeeze margins while tying central banks' hands. Priority: commodity hedges, physical gold, and defensive balance sheets.";
    } else if (f >= 80 && m >= 70) {
      regimeEs = "DOMINANCIA FISCAL EXTREMA";
      regimeEn = "EXTREME FISCAL DOMINANCE";
      chipClass = "risk-chip risk-chip--high";
      verdictEs =
        "Empinamiento agresivo en la parte larga (2s10s) por prima de riesgo soberano y diversificación de reservas centrales. Fuerte presión alcista sobre el oro y activos duros frente a duración larga en bonos.";
      verdictEn =
        "Aggressive bear-steepening driven by sovereign supply and central-bank reserve diversification. Strong structural tailwind for gold and hard assets over long-duration bonds.";
    } else if (stress < 42) {
      regimeEs = "DESINFLACIÓN ORDENADA";
      regimeEn = "ORDERLY DISINFLATION";
      chipClass = "risk-chip risk-chip--low";
      verdictEs =
        "Baja fricción marítima y disciplina fiscal moderada permiten normalización ordenada de curvas soberanas y expansión de múltiplos en activos de larga duración.";
      verdictEn =
        "Low maritime friction and contained fiscal deficits enable orderly yield normalization and multiple expansion across long-duration assets.";
    }

    simRegimeBadge.textContent = currentLang === "en" ? regimeEn : regimeEs;
    simRegimeBadge.className = chipClass;
    simVerdict.textContent = currentLang === "en" ? verdictEn : verdictEs;
  }

  [slEnergy, slFiscal, slTrade, slMonetary].forEach((sl) => {
    sl.addEventListener("input", () => {
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
      updateSimulator();
    });
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.dataset.preset];
      if (!p) return;
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      slEnergy.value = p.energy;
      slFiscal.value = p.fiscal;
      slTrade.value = p.trade;
      slMonetary.value = p.monetary;
      updateSimulator();
    });
  });

  document.getElementById("sim-reset").addEventListener("click", () => {
    document.querySelector('[data-preset="baseline"]').click();
  });

  /* ------------------------------------------------------------------------
     7. Dispatches Grid + Filter + Slide-Over Reader Drawer
     ------------------------------------------------------------------------ */
  const dispatchesGrid = document.getElementById("dispatches-grid");
  const filterPills = document.querySelectorAll(".filter-pill");
  let activeFilter = "all";
  let openDispatchId = null;

  function renderDispatches(filter = activeFilter) {
    activeFilter = filter;
    const list = filter === "all" ? DISPATCHES : DISPATCHES.filter((d) => d.category === filter);

    dispatchesGrid.innerHTML = list
      .map((item, idx) => {
        const isFeat = filter === "all" && item.featured && idx === 0;
        const cat = currentLang === "en" ? item.catEn : item.catEs;
        const title = currentLang === "en" ? item.titleEn : item.titleEs;
        const excerpt = currentLang === "en" ? item.excerptEn : item.excerptEs;
        const takeaways = currentLang === "en" ? item.takeawaysEn : item.takeawaysEs;
        const readLbl = currentLang === "en" ? "Open dispatch" : "Abrir despacho";

        if (isFeat) {
          return `
            <article class="dispatch-card dispatch-card--featured spotlight-card" data-open-dispatch="${item.id}" tabindex="0">
              <div>
                <div class="dispatch-meta">
                  <span class="mono-xs gold-text">${cat}</span>
                  <span class="mono-xs muted">· ${item.date}</span>
                  <span class="mono-xs muted">· ${item.readTime}</span>
                </div>
                <h3 class="dispatch-title">${title}</h3>
                <p class="dispatch-excerpt">${excerpt}</p>
                <div class="dispatch-foot" style="margin-top:1.35rem;">
                  <span class="mono-xs muted">FLAGSHIP BRIEFING</span>
                  <span class="dispatch-cta">${readLbl} →</span>
                </div>
              </div>
              <div class="dispatch-theses">
                <span class="mono-xs gold-text">${currentLang === "en" ? "KEY THESES" : "TESIS CLAVE"}</span>
                <ul>${takeaways.map((t) => `<li>${t}</li>`).join("")}</ul>
              </div>
            </article>
          `;
        }
        return `
          <article class="dispatch-card spotlight-card" data-open-dispatch="${item.id}" tabindex="0">
            <div>
              <div class="dispatch-meta">
                <span class="mono-xs gold-text">${cat}</span>
                <span class="mono-xs muted">· ${item.date}</span>
                <span class="mono-xs muted">· ${item.readTime}</span>
              </div>
              <h3 class="dispatch-title">${title}</h3>
              <p class="dispatch-excerpt">${excerpt}</p>
            </div>
            <div class="dispatch-foot">
              <span class="mono-xs muted">@lordreynard</span>
              <span class="dispatch-cta">${readLbl} →</span>
            </div>
          </article>
        `;
      })
      .join("");

    attachSpotlights();
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-selected", "true");
      renderDispatches(pill.dataset.filter);
    });
  });

  // Slide-Over Reader Drawer
  const readerDrawer = document.getElementById("reader-drawer");
  const drawerScroll = document.getElementById("drawer-scroll");
  const drawerProgress = document.getElementById("drawer-progress");
  const readerCat = document.getElementById("reader-cat");
  const readerMeta = document.getElementById("reader-meta");
  const readerTitle = document.getElementById("reader-title");
  const readerDek = document.getElementById("reader-dek");
  const readerTakeaways = document.getElementById("reader-takeaways");
  const readerProse = document.getElementById("reader-prose");
  const readerClose = document.getElementById("reader-close");
  const copyLinkBtn = document.getElementById("copy-link-btn");

  function openReader(id) {
    const item = DISPATCHES.find((d) => d.id === id);
    if (!item) return;
    openDispatchId = id;

    readerCat.textContent = currentLang === "en" ? item.catEn : item.catEs;
    readerMeta.textContent = `${item.date} · ${item.readTime} · @LORDREYNARD`;
    readerTitle.textContent = currentLang === "en" ? item.titleEn : item.titleEs;
    readerDek.textContent = currentLang === "en" ? item.excerptEn : item.excerptEs;
    const tk = currentLang === "en" ? item.takeawaysEn : item.takeawaysEs;
    const prose = currentLang === "en" ? item.proseEn : item.proseEs;
    readerTakeaways.innerHTML = `
      <span class="mono-xs gold-text">${currentLang === "en" ? "EXECUTIVE TAKEAWAYS" : "PUNTOS CLAVE"}</span>
      <ul>${tk.map((t) => `<li>${t}</li>`).join("")}</ul>
    `;
    readerProse.innerHTML = prose.map((p) => `<p>${p}</p>`).join("");

    drawerScroll.scrollTop = 0;
    drawerProgress.style.width = "0%";
    readerDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    readerClose.focus();
  }

  function closeReader() {
    readerDrawer.hidden = true;
    document.body.style.overflow = "";
    openDispatchId = null;
  }

  dispatchesGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-dispatch]");
    if (card) openReader(card.dataset.openDispatch);
  });

  dispatchesGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-open-dispatch]");
      if (card) {
        e.preventDefault();
        openReader(card.dataset.openDispatch);
      }
    }
  });

  drawerScroll.addEventListener("scroll", () => {
    const maxScroll = drawerScroll.scrollHeight - drawerScroll.clientHeight;
    const pct = maxScroll > 0 ? (drawerScroll.scrollTop / maxScroll) * 100 : 0;
    drawerProgress.style.width = `${pct}%`;
  });

  readerClose.addEventListener("click", closeReader);
  readerDrawer.addEventListener("click", (e) => {
    if (e.target === readerDrawer) closeReader();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !readerDrawer.hidden) closeReader();
  });

  copyLinkBtn.addEventListener("click", () => {
    const url = `${window.location.href.split("#")[0]}#${openDispatchId || "dispatches"}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(currentLang === "en" ? "Dispatch link copied." : "Enlace copiado al portapapeles."),
        () => showToast("URL: " + url)
      );
    } else {
      showToast(currentLang === "en" ? "Reference copied." : "Referencia copiada.");
    }
  });

  /* ------------------------------------------------------------------------
     8. Cursor Spotlights, Magnetic Buttons, Scroll Progress & Reveals
     ------------------------------------------------------------------------ */
  function attachSpotlights() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // Subtle magnetic pull on buttons (desktop pointer only)
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // Top scroll progress bar
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? window.scrollY / h : 0;
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    },
    { passive: true }
  );

  // IntersectionObserver for smooth blur-to-sharp reveals + KPI count-up
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Animated KPI Counters
  function animateCounters() {
    document.querySelectorAll(".counter").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const duration = 1250;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     9. Theme Toggle, Language Switcher, Mobile Menu & Forms
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    try {
      localStorage.setItem("lordreynard-v2-theme", theme);
    } catch (_) {}
  }

  try {
    const saved = localStorage.getItem("lordreynard-v2-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  } catch (_) {}

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
  });

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    langLabel.textContent = lang === "es" ? "EN" : "ES";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    updateDossierUI(activeRegionKey);
    updateSimulator();
    renderDispatches(activeFilter);
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });

  menuToggle.addEventListener("click", () => {
    const open = !mobileDrawer.hidden;
    mobileDrawer.hidden = open;
    menuToggle.setAttribute("aria-expanded", String(!open));
  });

  mobileDrawer.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    })
  );

  // Toast & Forms
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 3200);
  }

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  }

  const subForm = document.getElementById("subscribe-form");
  const subMsg = document.getElementById("subscribe-msg");
  subForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("sub-email").value.trim();
    if (!validEmail(email)) {
      subMsg.textContent = currentLang === "en" ? "Enter a valid email address." : "Introduce un correo electrónico válido.";
      subMsg.className = "form-msg is-err";
      return;
    }
    subMsg.textContent =
      currentLang === "en"
        ? `Confirmed — ${email} added to The Weekly Reynard Brief.`
        : `Confirmado — ${email} suscrito a The Weekly Reynard Brief.`;
    subMsg.className = "form-msg is-ok";
    showToast(currentLang === "en" ? "Subscription confirmed." : "Suscripción confirmada.");
    subForm.reset();
  });

  const advForm = document.getElementById("advisory-form");
  const advMsg = document.getElementById("advisory-msg");
  advForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("adv-name").value.trim();
    const email = document.getElementById("adv-email").value.trim();
    const notes = document.getElementById("adv-notes").value.trim();
    if (!name || !validEmail(email) || notes.length < 6) {
      advMsg.textContent =
        currentLang === "en"
          ? "Please complete your name, work email, and brief scope."
          : "Completa tu nombre, email corporativo y un breve alcance.";
      advMsg.className = "form-msg is-err";
      return;
    }
    advMsg.textContent =
      currentLang === "en"
        ? `Briefing request logged. @lordreynard's desk will reply to ${email}.`
        : `Solicitud registrada. El equipo de @lordreynard responderá a ${email}.`;
    advMsg.className = "form-msg is-ok";
    showToast(currentLang === "en" ? "Briefing inquiry sent." : "Solicitud de briefing enviada.");
    advForm.reset();
  });

  /* ------------------------------------------------------------------------
     10. Boot
     ------------------------------------------------------------------------ */
  attachSpotlights();
  updateDossierUI(activeRegionKey);
  updateSimulator();
  renderDispatches("all");
  animateCounters();
  requestAnimationFrame(drawGlobe);
})();
