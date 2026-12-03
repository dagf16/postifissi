// Guide pratiche originali di PostiFissi. Testi scritti in italiano semplice.
export const guide = [
{
  slug: "come-funziona-inpa",
  titolo: "Come funziona il portale inPA, passo dopo passo",
  descrizione: "Guida semplice al Portale unico del reclutamento inPA: accesso, curriculum, ricerca dei bandi, domanda, pagamento della tassa e ricevuta.",
  aggiornata: "2026-12-03",
  tempo: "6 minuti",
  html: `
<p>inPA è il <strong>Portale unico del reclutamento</strong> della Pubblica amministrazione, gestito dal Dipartimento della Funzione pubblica. Oggi quasi tutti i concorsi pubblici passano da lì: alcuni si fanno interamente su inPA, altri usano inPA come vetrina e ti rimandano alla piattaforma dell'ente (succede spesso con Forze armate, Polizia e aziende sanitarie).</p>
<p class="note">Regola d'oro: il sito ufficiale è <strong>www.inpa.gov.it</strong>. Nessuno deve chiederti soldi per “iscriverti a inPA”: è gratis. Le uniche spese sono le eventuali tasse di concorso indicate nel bando, pagate con pagoPA.</p>

<h2>1. Prima di tutto: l'accesso</h2>
<p>Per entrare serve un'identità digitale: <strong>SPID</strong>, <strong>CIE</strong> (Carta d'identità elettronica), <strong>CNS</strong> oppure <strong>eIDAS</strong> se sei cittadino di un altro Paese UE. Non esiste un accesso con semplice email e password. Se non hai ancora nessuna di queste, leggi la nostra guida <a href="/guide/spid-cie-pec-cosa-serve/">SPID, CIE e PEC</a>.</p>

<h2>2. Completa il tuo profilo (il curriculum)</h2>
<p>Al primo accesso inPA ti chiede di compilare il profilo: dati anagrafici, recapiti, titoli di studio, esperienze di lavoro, corsi, lingue, eventuali titoli di riserva o preferenza. Fallo con calma una volta sola: i dati vengono riproposti in automatico in ogni domanda.</p>
<ul>
<li><strong>Titolo di studio</strong>: inserisci il nome esatto, l'istituto o l'università, la data e il voto. Per le lauree indica la classe (es. L-18, LM-56): molti bandi ammettono solo classi precise.</li>
<li><strong>Esperienze</strong>: per quelle nella Pubblica amministrazione servono ente, periodo e inquadramento.</li>
<li><strong>Domicilio digitale</strong>: aggiungi la tua PEC. Molti bandi la rendono obbligatoria, ed è lì che arrivano le comunicazioni ufficiali.</li>
</ul>

<h2>3. Trova il bando giusto</h2>
<p>Nella sezione dei bandi puoi cercare per parola chiave, regione, ente e stato (aperto/chiuso). Quando apri un bando, guarda subito tre cose: <strong>data di scadenza (con l'ora!)</strong>, <strong>requisiti</strong> e <strong>allegati</strong>. Il PDF del bando è l'unico documento che conta davvero: le schede, comprese le nostre, sono riassunti.</p>

<h2>4. Compila la domanda</h2>
<ol>
<li>Premi il pulsante di candidatura nella pagina del bando.</li>
<li>Controlla i dati presi dal profilo e completa quelli richiesti dal singolo concorso (ad esempio la sede o il profilo scelto, le riserve, gli ausili per le prove).</li>
<li>Rispondi alle dichiarazioni obbligatorie: leggi bene, perché stai firmando un'autocertificazione.</li>
<li>Carica gli allegati se il bando li chiede (curriculum, ricevute, certificazioni).</li>
</ol>

<h2>5. Paga la tassa, se prevista</h2>
<p>Molti enti chiedono un contributo di ammissione, spesso intorno ai 10 euro. Di solito si paga dentro inPA nella sezione “Pagamenti” tramite pagoPA, altre volte con il sistema indicato dall'ente. Conserva sempre la ricevuta.</p>

<h2>6. Invia e conserva la ricevuta</h2>
<p>La domanda è valida solo quando la invii. Dopo l'invio ricevi una ricevuta con data e ora: scaricala. Finché il bando è aperto, in genere puoi ritirare la domanda e ripresentarla corretta: l'ultima inviata sostituisce le precedenti, ma controlla cosa dice il bando.</p>

<h2>7. Dopo l'invio: segui le comunicazioni</h2>
<p>Date delle prove, ammessi, rinvii e graduatorie vengono pubblicati sulla pagina del concorso in inPA e/o sul sito dell'ente. Queste pubblicazioni spesso “valgono come notifica”: se non le leggi, nessuno ti chiama. Segna in agenda di controllare ogni settimana.</p>

<h2>Errori da evitare</h2>
<ul>
<li>Aspettare l'ultimo giorno: i portali possono rallentare proprio a ridosso delle scadenze.</li>
<li>Confondere l'ora: molte scadenze sono alle 12:00, non a mezzanotte.</li>
<li>Dichiarare un titolo “simile” a quello richiesto: se non è nell'elenco del bando o non è equipollente per legge, rischi l'esclusione anche dopo aver vinto.</li>
</ul>`
},
{
  slug: "spid-cie-pec-cosa-serve",
  titolo: "SPID, CIE e PEC: cosa serve prima di fare domanda",
  descrizione: "Cosa sono SPID, CIE e PEC, perché servono per i concorsi pubblici e come ottenerli in tempo, senza spendere più del necessario.",
  aggiornata: "2026-12-03",
  tempo: "5 minuti",
  html: `
<p>Per partecipare a un concorso pubblico online servono due cose diverse: un modo per <strong>dimostrare chi sei</strong> (SPID o CIE) e un indirizzo dove la Pubblica amministrazione può <strong>scriverti con valore legale</strong> (la PEC o un domicilio digitale). Preparale prima di trovare il bando dei tuoi sogni: ottenerle può richiedere qualche giorno.</p>

<h2>SPID: l'identità digitale</h2>
<p>Lo SPID è un'unica coppia di credenziali (nome utente e password, più un secondo fattore come l'app o un codice) che ti fa entrare in tutti i servizi pubblici online, compreso inPA.</p>
<ul>
<li><strong>Come si ottiene</strong>: lo rilasciano diversi gestori accreditati (l'elenco ufficiale è su spid.gov.it). Il riconoscimento si può fare di persona, via webcam, con la CIE o con la firma digitale.</li>
<li><strong>Quanto costa</strong>: dipende dal gestore e dal tipo di riconoscimento; alcune modalità sono gratuite, altre a pagamento.</li>
<li><strong>Livello</strong>: per i concorsi basta normalmente il livello 2 (password + codice o app).</li>
</ul>

<h2>CIE: la carta d'identità elettronica</h2>
<p>Se hai la carta d'identità elettronica (quella formato tessera), puoi usarla per accedere con “Entra con CIE”, tramite l'app ufficiale <strong>CieID</strong> sullo smartphone. Ti servono il PIN e il PUK, che ricevi in due metà: una al momento della richiesta in Comune, l'altra insieme alla carta. Conservale.</p>
<p class="note">Consiglio pratico: attiva l'app CieID con calma, non la sera della scadenza. Se hai perso il PIN, puoi recuperarlo con il PUK; se hai perso anche il PUK, devi rivolgerti al Comune.</p>

<h2>PEC: la posta elettronica certificata</h2>
<p>La PEC è un'email con valore di raccomandata con ricevuta di ritorno. Molti bandi la chiedono obbligatoriamente, perché le comunicazioni ufficiali (convocazioni, esclusioni, assunzioni) arrivano lì.</p>
<ul>
<li>Deve essere <strong>intestata a te</strong>: non usare quella di un familiare o dell'ufficio.</li>
<li>Si attiva con un gestore accreditato (l'elenco è pubblicato dall'Agenzia per l'Italia digitale). Di solito ha un piccolo costo annuale.</li>
<li>Controllala spesso, o imposta l'inoltro delle notifiche sulla tua email normale.</li>
</ul>

<h2>Altre cose utili da avere pronte</h2>
<ul>
<li>Una scansione leggibile del documento d'identità e del codice fiscale.</li>
<li>Il dettaglio dei titoli di studio: nome esatto, classe di laurea, voto, data e ateneo.</li>
<li>Un metodo di pagamento compatibile con pagoPA per le eventuali tasse di concorso.</li>
<li>Se ti servono ausili o tempi aggiuntivi (per esempio per DSA o disabilità), la certificazione medica da allegare.</li>
</ul>

<h2>Checklist in 30 secondi</h2>
<ol>
<li>SPID o CIE funzionanti (prova ad accedere a inPA oggi).</li>
<li>PEC personale attiva.</li>
<li>Profilo inPA compilato.</li>
<li>Documenti scansionati in PDF.</li>
</ol>`
},
{
  slug: "come-leggere-un-bando",
  titolo: "Come leggere un bando pubblico senza perdersi nel burocratese",
  descrizione: "Dove guardare in un bando di concorso: scadenza, requisiti, posti, riserve, prove, punteggi e tassa. Con un piccolo dizionario del burocratese.",
  aggiornata: "2026-12-03",
  tempo: "7 minuti",
  html: `
<p>Un bando può essere lungo trenta pagine, ma le informazioni che decidono se puoi partecipare sono poche. Ecco un metodo in sei passi per leggerlo in dieci minuti, senza saltare nulla di importante.</p>

<h2>1. La scadenza (e l'ora)</h2>
<p>Cerca le parole “termine”, “scadenza” o “entro”. Spesso il bando dice “entro trenta giorni dalla pubblicazione”: in quel caso la data esatta è sul portale inPA o in Gazzetta Ufficiale. Segna anche l'<strong>ora</strong>: le 12:00 sono comunissime. Se la scadenza cade in un giorno festivo, di solito slitta al primo giorno lavorativo, ma verificalo sempre nel testo.</p>

<h2>2. I requisiti di ammissione</h2>
<p>Sono di due tipi:</p>
<ul>
<li><strong>Generali</strong>: cittadinanza, maggiore età, diritti politici, nessuna condanna incompatibile, idoneità fisica. Sono quasi sempre uguali.</li>
<li><strong>Specifici</strong>: il titolo di studio esatto, eventuali abilitazioni, patenti, iscrizione a un albo, limiti di età. Qui si gioca tutto.</li>
</ul>
<p>Leggi l'elenco dei titoli <strong>parola per parola</strong>. “Laurea in ingegneria” non è “qualsiasi laurea tecnica”. Se il bando elenca classi di laurea (L-7, LM-23…), controlla la classe scritta sul tuo certificato.</p>

<h2>3. Posti, riserve e sedi</h2>
<p>Il numero dei posti è in apertura. Subito dopo trovi spesso le <strong>riserve</strong>: posti destinati prima a certe categorie (volontari delle Forze armate, chi ha fatto il Servizio civile, personale interno, categorie protette). Se non rientri in una riserva, i posti “per tutti” sono meno di quelli del titolo. Controlla anche le <strong>sedi</strong>: in alcuni concorsi scegli la regione al momento della domanda e non potrai cambiarla.</p>

<h2>4. Le prove d'esame</h2>
<p>Cerca l'articolo “Prove d'esame” o “Programma”. Ti dice:</p>
<ul>
<li>se c'è una <strong>preselezione</strong> (quiz per sfoltire i candidati, di solito solo se le domande sono tante);</li>
<li>com'è la <strong>prova scritta</strong> (quiz a risposta multipla, domande aperte, tema, caso pratico);</li>
<li>se c'è una <strong>prova orale</strong> o pratica e su quali materie;</li>
<li>il <strong>punteggio minimo</strong> per passare (spesso 21/30).</li>
</ul>
<p>L'elenco delle materie è il tuo programma di studio: copialo e trasformalo in una checklist.</p>

<h2>5. Titoli e punteggi</h2>
<p>Nei concorsi “per titoli ed esami” una parte del punteggio arriva da titoli di studio, esperienze e pubblicazioni. Leggi come vengono valutati: a volte un master o un servizio nella Pubblica amministrazione fanno la differenza in graduatoria.</p>

<h2>6. Tassa, allegati e comunicazioni</h2>
<p>Controlla se è prevista una tassa (quanto, come si paga, entro quando), quali allegati servono e dove verranno pubblicate le comunicazioni. Se il bando dice che la pubblicazione sul sito “ha valore di notifica”, significa che nessuno ti avviserà personalmente.</p>

<h2>Piccolo dizionario del burocratese</h2>
<ul>
<li><strong>Area degli istruttori</strong>: profili per diplomati (ex categoria C negli enti locali).</li>
<li><strong>Area dei funzionari</strong>: profili per laureati (ex categoria D).</li>
<li><strong>Operatori esperti</strong>: profili tecnici o esecutivi, spesso con qualifica professionale.</li>
<li><strong>Tempo indeterminato</strong>: il “posto fisso”. <strong>Determinato</strong>: contratto a scadenza.</li>
<li><strong>Equipollente</strong>: un titolo che la legge considera uguale a quello richiesto.</li>
<li><strong>Graduatoria</strong>: la classifica finale; può essere usata anche per assunzioni successive.</li>
<li><strong>Ammissione con riserva</strong>: fai le prove, ma i requisiti verranno controllati dopo.</li>
<li><strong>Perentorio</strong>: senza eccezioni. Se scade, scade.</li>
</ul>`
},
{
  slug: "come-preparare-quiz-scritto-orale",
  titolo: "Come preparare quiz, prova scritta e orale",
  descrizione: "Metodo pratico per preparare un concorso pubblico: piano di studio, preselezione a quiz, prova scritta e colloquio orale, più gli errori da evitare.",
  aggiornata: "2026-12-03",
  tempo: "7 minuti",
  html: `
<p>Non serve studiare tutto: serve studiare <strong>quello che chiede il bando</strong>, nel formato in cui te lo chiederà. Ecco un metodo concreto, adatto anche a chi lavora e ha poco tempo.</p>

<h2>Prima di aprire i libri: il piano</h2>
<ol>
<li><strong>Copia il programma</strong> d'esame dal bando in un foglio, materia per materia.</li>
<li><strong>Assegna un peso</strong> a ogni materia: quanto pesa nelle prove e quanto la conosci già.</li>
<li><strong>Calcola il tempo</strong> disponibile fino alla prova (spesso la data esce più tardi: considera almeno 6-8 settimane).</li>
<li><strong>Programma i ripassi</strong>: un'ora di ripasso a settimana su ciò che hai già studiato vale più di due ore di materiale nuovo.</li>
</ol>

<h2>La preselezione a quiz</h2>
<p>Serve a ridurre il numero dei candidati. Spesso include logica, comprensione del testo, situazioni pratiche e domande sulle materie del bando.</p>
<ul>
<li>Se l'ente pubblica una <strong>banca dati</strong> ufficiale di quesiti, quella è la tua priorità assoluta.</li>
<li>Allenati <strong>a tempo</strong>: simula la prova con il cronometro e lo stesso numero di domande.</li>
<li>Impara le regole di punteggio: se una risposta sbagliata toglie punti, conviene lasciare in bianco quando non sei sicuro.</li>
<li>Tieni un quaderno degli errori: ripassa quelli, non le domande che sai già.</li>
</ul>

<h2>La prova scritta</h2>
<p>Può essere a quiz, a domande aperte brevi, un tema o un caso pratico. Per le domande aperte:</p>
<ul>
<li>Rispondi subito alla domanda nella prima frase, poi spiega.</li>
<li>Cita le norme principali in modo preciso (es. “D.Lgs. 165/2001”) solo se sei sicuro.</li>
<li>Usa paragrafi brevi e una calligrafia leggibile, se è su carta.</li>
<li>Allenati scrivendo davvero, con il tempo della prova: leggere non basta.</li>
</ul>

<h2>La prova orale</h2>
<p>La commissione valuta cosa sai, ma anche come ragioni e come ti esprimi.</p>
<ul>
<li>Prepara una breve presentazione di te (un minuto) legata al ruolo.</li>
<li>Ripeti ad alta voce gli argomenti, meglio se davanti a qualcuno che ti fa domande.</li>
<li>Se non sai una risposta, ragiona a voce alta partendo da ciò che conosci: è meglio del silenzio.</li>
<li>Ripassa informatica di base e inglese: sono quasi sempre verificati all'orale.</li>
<li>Per i ruoli con contatto col pubblico, aspettati domande situazionali (“cosa faresti se…”).</li>
</ul>

<h2>Il giorno della prova</h2>
<ul>
<li>Controlla la convocazione due volte: sede, orario, documenti da portare.</li>
<li>Porta documento d'identità valido, ricevuta della domanda e tutto ciò che è richiesto.</li>
<li>Arriva presto: le operazioni di identificazione possono durare a lungo.</li>
</ul>

<h2>Errori comuni</h2>
<ul>
<li>Studiare da manuali generici senza confrontarli con il programma del bando.</li>
<li>Fare solo quiz senza capire gli argomenti: all'orale si vede.</li>
<li>Ignorare la parte su informatica, lingua e competenze trasversali.</li>
<li>Non controllare il sito dell'ente: date e sedi possono cambiare.</li>
</ul>
<p class="note">Fai un concorso alla volta, ma tienine d'occhio più di uno: molte materie (diritto amministrativo, enti locali, codice dell'amministrazione digitale) tornano in tanti bandi.</p>`
}
];
