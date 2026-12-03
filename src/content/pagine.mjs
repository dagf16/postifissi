// Pagine istituzionali di PostiFissi.
// I campi tra parentesi quadre vanno completati PRIMA di attivare qualsiasi pubblicità.
export const CONTATTO = "[indirizzo email della redazione – da definire]";
export const TITOLARE = "[Titolare del trattamento – nome e recapiti da completare prima dell'attivazione della pubblicità]";

export const pagine = {
"chi-siamo": {
  titolo: "Chi siamo: perché ci chiamiamo PostiFissi",
  descrizione: "PostiFissi è un motore di ricerca indipendente dei concorsi pubblici: schede chiare, verificate sulle fonti ufficiali, con link diretto al bando.",
  html: `
<p>Diciamolo subito: sì, il nome è <strong>un po' ironico</strong>. Il “posto fisso” è un mito italiano da barzelletta, da film, da pranzo della domenica. Lo abbiamo preso in prestito apposta, con un sorriso.</p>
<p>Ma dietro il nome c'è un lavoro serissimo. Un concorso pubblico può cambiare la vita di una persona, e chi cerca lavoro nella Pubblica amministrazione merita informazioni <strong>chiare, corrette e verificate</strong>, non elenchi confusi, titoli acchiappa-clic o scadenze sbagliate.</p>

<h2>Cosa facciamo</h2>
<ul>
<li>Raccogliamo i concorsi aperti e li riassumiamo in <strong>italiano semplice</strong>: chi assume, quanti posti, dove, con quale titolo di studio, entro quando e con quali prove.</li>
<li>Mettiamo sempre il <strong>link diretto al bando ufficiale</strong>, su inPA o sul sito dell'ente.</li>
<li>Spostiamo in <a href="/archivio/">archivio</a> i bandi scaduti, così non perdi tempo.</li>
<li>Scriviamo <a href="/guide/">guide pratiche</a> per arrivare preparati alla domanda e alle prove.</li>
</ul>

<h2>Il nostro metodo di verifica</h2>
<ol>
<li><strong>Solo fonti ufficiali.</strong> Ogni scheda nasce dal bando pubblicato sul Portale unico del reclutamento inPA, in Gazzetta Ufficiale, nei bollettini regionali o sul sito istituzionale dell'ente.</li>
<li><strong>Dati controllati sul testo.</strong> Posti, scadenza (con l'ora), titolo di studio e prove vengono letti nel bando. Se un dato non è indicato, lo scriviamo: “non specificato”.</li>
<li><strong>Data di ultima verifica.</strong> Ogni scheda mostra quando l'abbiamo controllata l'ultima volta.</li>
<li><strong>Niente invenzioni.</strong> Non pubblichiamo “concorsi in arrivo” spacciati per bandi aperti, né date non confermate.</li>
<li><strong>Correzioni rapide.</strong> Se trovi un errore, <a href="/contatti/">segnalacelo</a>: lo verifichiamo e correggiamo.</li>
</ol>
<p class="note">PostiFissi è un sito <strong>indipendente</strong>: non è un ente pubblico, non è collegato alle amministrazioni che pubblicano i bandi e non gestisce le domande. Fa fede sempre e solo il bando ufficiale.</p>

<h2>Come ci sosteniamo</h2>
<p>Il sito è gratuito. In futuro potremo mostrare <strong>pubblicità chiaramente segnalata</strong>, sempre separata dai contenuti: nessun annuncio travestito da concorso, nessun corso a pagamento spacciato per requisito. Prima di attivarla aggiorneremo le pagine <a href="/privacy/">Privacy</a> e <a href="/cookie/">Cookie</a> e ti chiederemo il consenso dove serve.</p>`
},
"contatti": {
  titolo: "Contatti: segnala un bando o un errore",
  descrizione: "Come segnalare a PostiFissi un concorso pubblico da aggiungere o un errore in una scheda. Cosa scriverci per una verifica rapida.",
  html: `
<p>PostiFissi vive anche grazie a chi lo usa. Se hai trovato un concorso che manca o un dato che non torna, scrivici: verifichiamo tutto sulla fonte ufficiale prima di pubblicare o correggere.</p>
<h2>Per segnalare un bando</h2>
<ul>
<li>il <strong>link ufficiale</strong> (pagina inPA, Gazzetta Ufficiale o sito dell'ente);</li>
<li>il nome dell'ente e del profilo;</li>
<li>la scadenza, se la conosci.</li>
</ul>
<h2>Per segnalare un errore</h2>
<ul>
<li>il link della nostra scheda;</li>
<li>cosa non è corretto e dove hai trovato il dato giusto (articolo o pagina del bando).</li>
</ul>
<h2>Come scriverci</h2>
<p>Indirizzo email della redazione: <strong>${"__CONTATTO__"}</strong></p>
<p class="note">Importante: PostiFissi <strong>non è un ente pubblico</strong> e non riceve domande di partecipazione. Per candidarti usa sempre il portale indicato nel bando. Non inviarci documenti personali, dati sanitari o copie di documenti d'identità.</p>`
},
"privacy": {
  titolo: "Informativa sulla privacy",
  descrizione: "Informativa sul trattamento dei dati personali di PostiFissi ai sensi del Regolamento UE 2016/679 (GDPR) e del Codice privacy.",
  html: `
<p><em>Ultimo aggiornamento: 3 dicembre 2026.</em> Questa informativa spiega come vengono trattati i dati personali di chi visita PostiFissi, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (“GDPR”) e del D.Lgs. 196/2003 (“Codice privacy”).</p>

<h2>1. Titolare del trattamento</h2>
<p>${"__TITOLARE__"}<br>Contatto per questioni privacy: ${"__CONTATTO__"}</p>

<h2>2. Quali dati trattiamo</h2>
<h3>a) Dati di navigazione</h3>
<p>Come ogni sito web, i server che ospitano PostiFissi registrano automaticamente alcuni dati tecnici quando visiti le pagine: indirizzo IP, data e ora della richiesta, pagina richiesta, tipo di browser e sistema operativo, codice di risposta. Questi dati servono a far funzionare il sito, a garantirne la sicurezza (ad esempio contro attacchi informatici) e a risolvere problemi tecnici. Non vengono usati per identificarti né per profilarti.</p>
<h3>b) Dati che ci invii volontariamente</h3>
<p>Se ci scrivi per segnalare un bando o un errore, trattiamo il tuo indirizzo email e quanto scrivi nel messaggio, solo per risponderti e gestire la segnalazione. Ti chiediamo di non inviarci dati particolari (salute, opinioni, ecc.) né copie di documenti.</p>
<h3>c) Preferenze salvate sul tuo dispositivo</h3>
<p>Se scegli il tema chiaro o scuro, la preferenza viene salvata solo nel tuo browser (localStorage) e non ci viene trasmessa.</p>

<h2>3. Finalità e basi giuridiche</h2>
<ul>
<li><strong>Funzionamento e sicurezza del sito</strong>: legittimo interesse del titolare (art. 6, par. 1, lett. f GDPR).</li>
<li><strong>Risposta alle segnalazioni</strong>: esecuzione di una tua richiesta (art. 6, par. 1, lett. b GDPR) e legittimo interesse a mantenere corretti i contenuti.</li>
<li><strong>Obblighi di legge</strong>: quando la legge lo richiede (art. 6, par. 1, lett. c GDPR).</li>
</ul>
<p>Oggi PostiFissi <strong>non usa</strong> cookie di profilazione, strumenti di statistica di terze parti né pubblicità. Se in futuro verranno attivati, questa informativa sarà aggiornata prima e, dove richiesto, ti verrà chiesto il consenso (art. 6, par. 1, lett. a GDPR).</p>

<h2>4. Destinatari e fornitori</h2>
<p>I dati possono essere trattati da fornitori tecnici che agiscono come responsabili del trattamento (art. 28 GDPR), in particolare il servizio di hosting e distribuzione dei contenuti (Cloudflare, Inc., che gestisce Cloudflare Pages) e, per le email, il fornitore di posta della redazione. I dati non vengono venduti né ceduti a terzi per fini commerciali.</p>

<h2>5. Trasferimenti fuori dall'Unione europea</h2>
<p>Alcuni fornitori possono trattare dati anche fuori dall'UE (ad esempio negli Stati Uniti). In questi casi il trasferimento avviene sulla base di una decisione di adeguatezza della Commissione europea (come l'EU-U.S. Data Privacy Framework, per i fornitori aderenti) o di clausole contrattuali standard.</p>

<h2>6. Per quanto tempo conserviamo i dati</h2>
<ul>
<li>Dati di navigazione: per il tempo previsto dal fornitore di hosting per finalità di sicurezza, di norma per periodi brevi.</li>
<li>Email e segnalazioni: per il tempo necessario a gestire la richiesta e comunque non oltre 24 mesi, salvo obblighi di legge.</li>
</ul>

<h2>7. I tuoi diritti</h2>
<p>Puoi chiedere in qualsiasi momento l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento basato sul legittimo interesse (articoli 15-22 GDPR), scrivendo al contatto indicato sopra. Se ritieni che il trattamento violi la normativa, puoi presentare reclamo al <strong>Garante per la protezione dei dati personali</strong> (www.garanteprivacy.it).</p>

<h2>8. Minori</h2>
<p>Il sito è rivolto a un pubblico generale e non raccoglie consapevolmente dati di minori di 14 anni.</p>

<h2>9. Modifiche</h2>
<p>Questa informativa può essere aggiornata, ad esempio quando verranno attivati statistiche o pubblicità. La data in alto indica l'ultima versione.</p>`
},
"cookie": {
  titolo: "Cookie policy",
  descrizione: "Quali cookie e strumenti simili usa PostiFissi: oggi solo strumenti tecnici, nessuna profilazione e nessuna pubblicità.",
  html: `
<p><em>Ultimo aggiornamento: 3 dicembre 2026.</em> Questa pagina spiega quali cookie e strumenti simili usa PostiFissi, nel rispetto della normativa europea e italiana e delle Linee guida del Garante privacy sui cookie (10 giugno 2021).</p>

<h2>Cosa sono i cookie</h2>
<p>I cookie sono piccoli file di testo che un sito salva nel browser. Strumenti simili sono, ad esempio, il localStorage del browser. Si dividono in <strong>tecnici</strong> (servono a far funzionare il sito e non richiedono consenso) e <strong>di profilazione o di terze parti</strong> (per statistiche avanzate o pubblicità, che richiedono il tuo consenso preventivo).</p>

<h2>Cosa usa PostiFissi oggi</h2>
<table>
<thead><tr><th>Nome</th><th>Tipo</th><th>A cosa serve</th><th>Durata</th></tr></thead>
<tbody>
<tr><td><code>pf-theme</code> (localStorage)</td><td>Tecnico, di prima parte</td><td>Ricorda se hai scelto il tema chiaro o scuro</td><td>Finché non lo cancelli dal browser</td></tr>
<tr><td>Eventuali cookie di sicurezza del fornitore di hosting (Cloudflare)</td><td>Tecnici</td><td>Protezione del sito da traffico malevolo, solo se necessari</td><td>Breve, secondo la policy del fornitore</td></tr>
</tbody>
</table>
<p>PostiFissi <strong>non usa</strong> cookie di profilazione, pixel pubblicitari o strumenti di statistica di terze parti. Per questo oggi non vedi un banner che chiede il consenso: per gli strumenti tecnici non è richiesto.</p>

<h2>In futuro: pubblicità dichiarata</h2>
<p>Se attiveremo pubblicità o statistiche di terze parti, prima di farlo:</p>
<ul>
<li>aggiorneremo questa pagina e l'<a href="/privacy/">informativa privacy</a> con l'elenco dei fornitori;</li>
<li>mostreremo un banner che ti permette di <strong>accettare, rifiutare o scegliere</strong> con la stessa facilità, senza cookie non tecnici attivi prima della tua scelta;</li>
<li>potrai cambiare idea in qualsiasi momento da un link sempre visibile in fondo alle pagine.</li>
</ul>

<h2>Come gestire i cookie dal browser</h2>
<p>Puoi cancellare cookie e dati dei siti dalle impostazioni del tuo browser (Chrome, Safari, Firefox, Edge). Cancellando i dati di PostiFissi tornerai semplicemente al tema predefinito.</p>

<h2>Contatti</h2>
<p>Per domande su questa policy: ${"__CONTATTO__"}</p>`
}
};
