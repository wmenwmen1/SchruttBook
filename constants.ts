import { AppContent } from './types';

// Pfade zu den Bildern im "Images"-Ordner im Hauptverzeichnis (relativ zur index.html)
const dieterImg = './Images/Gerdesmeier_Hoch.jpg';
const leoImg = './Images/author_1.png';

export const CONTENT: Record<string, AppContent> = {
  en: {
    nav: {
      home: 'Home',
      authors: 'Authors',
      content: 'Book Content',
      buyNow: 'Order Book'
    },
    home: {
      title: 'Central Banks and Financial Markets',
      subtitle: 'An Integrated Perspective',
      coreMessageTitle: 'Central Theme',
      coreMessageText: 'The book examines how financial markets are changing at an incredible pace, facing new products, new pricing schemes, and recurring financial crises. It offers an integrated perspective on central banks and financial markets.',
      goalTitle: 'Goal',
      goalText: 'Provide the reader with a closer look at the conventional wisdom of financial markets and investment to see if it still applies. The book is structured to allow the reader to digest the material according to his or her preferences.',
      analogyTitle: 'The Navigator Analogy',
      analogyText: 'The book can be seen as a comprehensive navigator for the complex oceans of modern finance. The authors act as experienced captains (with expertise in central banking and investment banking), providing the reader with both the star charts (theoretical models like CAPM or PPP) and weather forecasts (market anomalies, credit cycles, and financial crisis mechanisms) to successfully steer through the ever-changing currents of global markets.'
    },
    authors: {
      title: 'About the Authors',
      list: [
        {
          name: 'Dieter Gerdesmeier',
          bio: 'Worked in various departments of the Deutsche Bundesbank before joining the European Central Bank (ECB) in 1998. Since March 2007, he has acted as Secretary to the Monetary Policy Committee in the ECB. He holds an honorary professorship at the Frankfurt School of Finance & Management.',
          image: dieterImg
        },
        {
          name: 'Leo Th. Schrutt',
          bio: 'Is considered one of the leading experts in investment banking in Switzerland. He worked for the Swiss National Bank and held top management positions at the Swiss Bank Corporation, the Union Bank of Switzerland, and the Julius Baer Group, where he was responsible for Asset Management and Research. He holds several board positions, advises international institutions, and holds a professorship at the University of Liechtenstein.',
          image: leoImg
        }
      ]
    },
    content: {
      title: 'Key Topics & Structure',
      description: 'The book covers major financial topics across several parts, supported by numerous real-world examples:',
      sections: [
        {
          title: 'Part I: Foundations',
          items: ['Introduction to the salient ingredients of the financial system and its main institutions.']
        },
        {
          title: 'Part II: Tools and Key Concepts',
          items: ['Overview of useful graphical (Time Series Charts, Scatterplots, Histograms, Boxplots), accounting (Balance Sheet, Income Statement), and statistical tools (Regression, Correlation Coefficient).']
        },
        {
          title: 'Risk and Return (Sessions 6 & 7)',
          items: ['Calculating returns, measuring risk, portfolio considerations, and quantifying market risk.', 'Key concepts include Beta and the Capital Asset Pricing Model (CAPM) as well as the Arbitrage Pricing Theory (APT).']
        },
        {
          title: 'Asset Categories (Part III)',
          items: [
            'Bond Markets (including risks like Interest Rate Risk, Default Risk)',
            'Stock Markets (Valuation, Indices, Investment strategies like Graham and Bogle Approach)',
            'Foreign Exchange Markets (Exchange Rate Regimes, Purchasing Power Parity, Interest Rate Parity, ERM II)',
            'Derivative Markets (Futures, Forwards, Options, Swaps, Credit Default Swaps)'
          ]
        },
        {
          title: 'Corporate Finance (Part IV)',
          items: ['Focus on the Cost of Capital and Dividends and Dividend Policy (including concepts like the Dividend Discount Model (DDM) and investor preference theories like the irrelevance theory and the bird-in-the-hand theory).']
        },
        {
          title: 'Market Functioning and Behaviour (Part V)',
          items: [
            'Discussion of Market Efficiency (Weak, Semi-Strong, Strong Form) and Market Anomalies',
            'Introduction to Behavioural Finance (e.g., mental accounting, high self-rating, anchoring, herd behavior)',
            'Analysis of Asset Price Bubbles (e.g., Tulipmania, Dot-Com Bubble, Minsky Moment)',
            'The problem of Information Asymmetries like Moral Hazard and Adverse Selection'
          ]
        },
        {
          title: 'Institutions and Policy (Part V)',
          items: [
            'Commercial Banks, other Financial Intermediaries (Pension Funds, Hedge Funds, Mutual Funds, Shadow Banking)',
            'Central Banks (ECB, US Federal Reserve System)',
            'Discussion of Monetary Policy (including quantity theory, P-Star Approach, Taylor Rules, transmission channels)'
          ]
        },
        {
          title: 'Financial Crises (Part VI)',
          items: ['Definition of financial crises, the concept of financial stability, and the European Banking Union (including SSM, SRM, EDIS).']
        }
      ]
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      authors: 'Autoren',
      content: 'Buchinhalt',
      buyNow: 'Buch bestellen'
    },
    home: {
      title: 'Central Banks and Financial Markets',
      subtitle: 'An Integrated Perspective',
      coreMessageTitle: 'Zentrales Thema',
      coreMessageText: 'Das Buch befasst sich mit dem unglaublichen Tempo des Wandels an den Finanzmärkten, neuen Produkten, neuen Preisschemata und den wiederkehrenden Finanzkrisen. Es bietet eine integrierte Perspektive auf Zentralbanken und Finanzmärkte.',
      goalTitle: 'Ziel',
      goalText: 'Es ist ratsam, die konventionelle Weisheit der Finanzmärkte und Anlagen genauer zu prüfen, um festzustellen, ob sie noch anwendbar ist. Das Buch ist modular aufgebaut, was dem Leser ermöglicht, die Inhalte seinen Präferenzen entsprechend zu verarbeiten.',
      analogyTitle: 'Die Navigator-Analogie',
      analogyText: 'Man könnte das Buch als einen umfassenden Navigator für die komplexen Weltmeere der modernen Finanzen betrachten. Die Autoren fungieren als erfahrene Kapitäne (mit Expertise bei Zentralbanken und im Investment Banking), die dem Leser sowohl die Sternenkarten (theoretische Modelle wie CAPM oder PPP) als auch die Wettervorhersagen (Marktanomalien, Kreditzyklen und die Mechanismen von Finanzkrisen) an die Hand geben, um erfolgreich durch die sich ständig ändernden Strömungen der globalen Märkte zu steuern.'
    },
    authors: {
      title: 'Über die Autoren',
      list: [
        {
          name: 'Dieter Gerdesmeier',
          bio: 'War in verschiedenen Abteilungen der Deutschen Bundesbank tätig, bevor er 1998 zur Europäischen Zentralbank (EZB) wechselte. Seit März 2007 ist er Sekretär des geldpolitischen Ausschusses der EZB und hat eine Honorarprofessur an der Frankfurt School of Finance & Management.',
          image: dieterImg
        },
        {
          name: 'Leo Th. Schrutt',
          bio: 'Er ist einer der führenden Experten im Investment Banking in der Schweiz. Er arbeitete für die Schweizerische Nationalbank und hatte Spitzenpositionen bei der Swiss Bank Corporation, der Union Bank of Switzerland und der Julius Baer Group inne, wo er für Asset Management und Research verantwortlich war. Er ist Mitglied mehrerer Verwaltungsräte, Berater internationaler Institutionen und Professor an der Universität Liechtenstein.',
          image: leoImg
        }
      ]
    },
    content: {
      title: 'Schlüsselthemen und Struktur',
      description: 'Das Buch behandelt wichtige Finanzthemen in mehreren Teilen, untermauert durch zahlreiche Beispiele aus der Praxis:',
      sections: [
        {
          title: 'Teil I: Grundlagen',
          items: ['Einführung in die wichtigsten Komponenten des Finanzsystems und seiner Hauptinstitutionen.']
        },
        {
          title: 'Teil II: Werkzeuge und Schlüsselkonzepte',
          items: ['Überblick über nützliche grafische (Zeitreihendiagramme, Streudiagramme, Histogramme, Boxplots), buchhalterische (Bilanz, Gewinn- und Verlustrechnung) und statistische Werkzeuge (Regression, Korrelationskoeffizient).']
        },
        {
          title: 'Risiko und Rendite (Sitzungen 6 & 7)',
          items: ['Berechnung von Renditen, Messung von Risiken, Portfolioüberlegungen und Quantifizierung des Marktrisikos.', 'Schlüsselkonzepte sind Beta und das Capital Asset Pricing Model (CAPM) sowie die Arbitrage Pricing Theory (APT).']
        },
        {
          title: 'Anlageklassen (Teil III)',
          items: [
            'Detaillierte Analyse der Rentenmärkte (einschließlich Risiken wie Zinsrisiko, Ausfallrisiko)',
            'Aktienmärkte (Bewertung, Indizes, Anlagestrategien wie Graham- und Bogle-Ansatz)',
            'Devisenmärkte (Wechselkursregime, Kaufkraftparität, Zinsparität, ERM II)',
            'Derivatemärkte (Futures, Forwards, Optionen, Swaps, Credit Default Swaps)'
          ]
        },
        {
          title: 'Unternehmensfinanzierung (Teil IV)',
          items: ['Fokus auf die Kapitalkosten und Dividenden und Dividendenpolitik (einschließlich Konzepte wie dem Dividend Discount Model (DDM) und Theorien der Investorenpräferenz wie der Irrelevanztheorie und der "Bird-in-the-Hand"-Theorie).']
        },
        {
          title: 'Marktfunktion und -verhalten (Teil V)',
          items: [
            'Erörterung der Markteffizienz (schwache, halb-starke, starke Form) und Marktanomalien',
            'Einführung in die Behavioral Finance (z. B. mentale Buchführung, hohe Selbsteinschätzung, Verankerung, Herdenverhalten)',
            'Analyse von Asset Price Bubbles (z. B. Tulipmania, Dot-Com-Blase, Minsky Moment)',
            'Das Problem der Informationsasymmetrien wie Moral Hazard und Adverse Selection'
          ]
        },
        {
          title: 'Institutionen und Politik (Teil V)',
          items: [
            'Geschäftsbanken, andere Finanzintermediäre (Pensionsfonds, Hedgefonds, Investmentfonds, Schattenbanken)',
            'Zentralbanken (EZB, US Federal Reserve System)',
            'Diskussion der Geldpolitik (einschließlich Quantitätstheorie, P-Star-Ansatz, Taylor-Regeln, Transmissionskanäle)'
          ]
        },
        {
          title: 'Finanzkrisen (Teil VI)',
          items: ['Definition von Finanzkrisen, das Konzept der Finanzstabilität und die Europäische Bankenunion (einschließlich SSM, SRM, EDIS).']
        }
      ]
    }
  }
};