// "Weiterdenken": regelbasierte Empfehlungen und Vorschläge je Branche. Stufe 0 der KI (ohne Sprachmodell, nachvollziehbar).
// Die Regeln sind bewusst Daten, damit sie wachsen können (neue Branche, neue Empfehlung) ohne Programmumbau.
const THEMEN={
  Gutachter:{tags:['kfzgutachter','unfallgutachten','schadensgutachten','verkehrsunfall','haftpflichtschaden','kfzsachverstaendiger','autounfall','werteermittlung'],ideen:['5 Schritte direkt nach einem Unfall','Wann lohnt sich ein eigenes Gutachten statt der Versicherungs-Schätzung?','Ein Schaden aus der Praxis (anonymisiert, mit Bild)','Was kostet ein Gutachten und wer zahlt es?']},
  Gastronomie:{tags:['restaurant','speisekarte','tischreservierung','regional','frischgekocht','foodie','mittagstisch'],ideen:['Das Tagesgericht','Hinter den Kulissen in der Küche','Neu auf der Karte','Veranstaltung oder Aktion der Woche']},
  'Bäckerei':{tags:['baeckerei','handwerk','frischgebacken','sauerteig','brot','kuchen','regional'],ideen:['Das Brot der Woche','Einblick in die Backstube','Saisonale Spezialitäten','Vorbestellung für Feiertage']},
  Mietwagen:{tags:['mietwagen','autovermietung','mobilitaet','urlaub','roadtrip','carrental'],ideen:['Neu in der Flotte','Tipps für die Urlaubsfahrt','Aktionspreis für das Wochenende']},
  'Online-Shop':{tags:['onlineshop','neuheiten','shopping','handmade','nachhaltig','sale'],ideen:['Neuheit der Woche','So wird es verwendet','Kundenfoto der Woche']},
  Handwerk:{tags:['handwerk','meisterbetrieb','vorherNachher','qualitaet','regional','projekt'],ideen:['Vorher-Nachher eines Projekts','Tipp vom Meister','Team und Ausbildung']},
  Praxis:{tags:['praxis','gesundheit','vorsorge','termin','team'],ideen:['Tipp für den Alltag (allgemein, keine Diagnosen)','Neues im Team','Urlaubs- und Vertretungshinweise']},
  Portfolio:{tags:['design','portfolio','kreativ','projekt','branding'],ideen:['Neues Projekt','Entstehungsprozess','Kundenstimme']},
  Allgemein:{tags:['lokal','regional','neuigkeiten'],ideen:['Neuigkeiten aus dem Betrieb','Ein Blick hinter die Kulissen','Eine Frage, die Kunden oft stellen']}
};
const t=b=>THEMEN[b]||THEMEN.Allgemein;
export const hashtagVorschlag=(branche,ort)=>[...t(branche).tags,...(ort?[String(ort).toLowerCase().replace(/[^a-zäöüß0-9]/g,'')]:[])].slice(0,12);
export const themenIdeen=branche=>t(branche).ideen;

// state: {doc, social (Zeile|undefined), jobs, postsTotal, letzterPost (ms|null), offeneAnfragenAlt (Anzahl), cfg}
export function empfehlungen(s){
  const R=[],has=x=>s.doc.blocks.some(b=>b.type===x),add=(prio,id,titel,grund,aktion)=>R.push({prio,id,titel,grund,aktion});
  const footer=s.doc.blocks.find(b=>b.type==='footer');
  if(!footer||!/impressum/i.test(footer.props.text)||!/datenschutz/i.test(footer.props.text))add(1,'recht','Impressum und Datenschutzerklärung ergänzen','Geschäftliche Websites in Deutschland brauchen beides, sonst drohen Abmahnungen.','Footer-Links und Seiten anlegen');
  if(s.offeneAnfragenAlt>0)add(1,'antworten',`${s.offeneAnfragenAlt} Anfrage(n) seit über 2 Tagen unbeantwortet`,'Schnelle Antworten entscheiden oft über den Auftrag.','Anfragen öffnen');
  if(!s.social)add(2,'ig-link','Instagram-Profil verlinken','Besucher finden Ihre Beiträge; kein Konto bei uns und keine Genehmigung nötig.','Social-Einstellungen: Profil-Link eintragen');
  if(s.social&&!has('social'))add(2,'social-block','Social-Media-Block auf die Seite setzen','Das Profil ist hinterlegt, aber auf der Website nicht sichtbar.','Baustein „Social Media“ hinzufügen');
  if(s.social&&s.social.modus==='link')add(3,'ig-auto','Automatisch auf Instagram posten (optional)','Einmal schreiben, überall erscheinen. Braucht ein Instagram-Business- oder Creator-Konto und eine einmalige Freigabe bei Meta.','Verbindung herstellen; Bilder müssen JPEG sein');
  if(!has('aktuelles'))add(2,'aktuelles','„Aktuelles“-Bereich aktivieren','Regelmäßige Beiträge verbessern die Auffindbarkeit und zeigen, dass der Betrieb aktiv ist.','Baustein „Aktuelles / Beiträge“ hinzufügen');
  else if(!s.letzterPost||Date.now()-s.letzterPost>30*864e5)add(3,'beitrag',s.letzterPost?'Seit über 30 Tagen kein Beitrag':'Noch kein Beitrag veröffentlicht','Wiederkehrende Inhalte halten die Seite lebendig. Themenideen: '+themenIdeen(s.branche).slice(0,3).join('; ')+'.','Beitrag schreiben');
  if(!has('zitat'))add(3,'bewertungen','Kundenstimmen einbauen','Echte Bewertungen schaffen Vertrauen, besonders bei Dienstleistungen.','Baustein „Zitat“ oder Google-Bewertungen verlinken');
  if(!has('oeffnung'))add(3,'zeiten','Öffnungs-/Erreichbarkeitszeiten angeben','Besucher wollen wissen, wann sie jemanden erreichen.','Baustein „Öffnungszeiten“ hinzufügen');
  add(3,'google','Google-Unternehmensprofil pflegen','Für lokale Suchen („in meiner Nähe“) ist es oft wichtiger als die eigene Website. Bietet eigene Beitrags- und Bewertungsfunktionen.','Profil bei Google beanspruchen und Link im Social-Block ergänzen');
  if(s.branche==='Gutachter')add(2,'gutachter-daten','Datenschutz bei Fahrzeug- und Unfalldaten klären','Fotos und Kennzeichen sind personenbezogen: Hinweistext, Speicherdauer und Zugriff regeln (Auftragsverarbeitung).','Datenschutzerklärung ergänzen; Aufbewahrung festlegen');
  if(s.branche==='Praxis')add(1,'praxis-daten','Keine Gesundheitsdaten im Formular abfragen','Diese Daten unterliegen strengeren Regeln (DSGVO Art. 9).','Formular auf Kontaktdaten und Wunschtermin beschränken');
  return R.sort((a,b)=>a.prio-b.prio);
}
