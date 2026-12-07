// themes/js/i18n.js - Central Internationalization (i18n) for Limazon
(function () {
    const STORAGE_KEY = 'limazon_lang';
    const SUPPORTED_UI_LANGS = ['de', 'en'];

    const TRANSLATIONS = {
        de: {
            // Common
            'common.save': 'Speichern',
            'common.saving': 'Speichere...',
            'common.saved': 'Gespeichert!',
            'common.cancel': 'Abbrechen',
            'common.delete': 'Löschen',
            'common.change': 'Ändern',
            'common.back': 'Zurück',
            'common.backHub': '← Hub',
            'common.loading': 'Laden...',
            'common.error': 'Fehler',
            'common.networkError': 'Netzwerkfehler',
            'common.serverError': 'Serverfehler',
            'common.language': 'Sprache',
            'common.languageLabel': 'Sprache',

            // Global Strike / Disabled Overlay (limo-global.js)
            'global.accessDenied': 'ZUGRIFF VERWEIGERT',
            'global.moduleLocked': 'Modul gesperrt',
            'global.moduleDisabled': 'MODUL DEAKTIVIERT',
            'global.moduleDisabledMsg': 'Der Server-Administrator hat diese Funktion für diese Instanz ausgeschaltet.',
            'global.modulePrefix': 'MODUL: {module}',
            'global.inNameOf': '🏴 Im Namen von: {name}',
            'global.endLabel': 'Ende:',
            'global.understood': 'Verstanden',

            // Index / Hub (index.html)
            'index.authSubtitle': 'Identifikation erforderlich.',
            'index.tabLogin': 'Login',
            'index.tabRegister': 'Registrieren',
            'index.serverInstance': 'Server-Instanz',
            'index.instanceMain': 'Hauptserver',
            'index.instanceRust': 'Rust',
            'index.instanceTest': 'Testserver',
            'index.loginUsernamePlaceholder': 'Benutzername oder E-Mail',
            'index.loginPasswordPlaceholder': 'Passwort',
            'index.rememberMe': 'Merken',
            'index.forgotPassword': 'Passwort vergessen?',
            'index.loginBtn': 'System betreten',
            'index.loggingIn': 'Verbinde...',
            'index.quickLogin': 'Schnell-Login',
            'index.passkeyBtnHtml': '<span class="text-xl">🛡️</span> Passkey',
            'index.passkeyWaiting': 'Warte auf Fingerabdruck...',
            'index.regUsernamePlaceholder': 'Benutzername (Min. 3 Zeichen)',
            'index.regEmailPlaceholder': 'E-Mail-Adresse (Optional)',
            'index.regPasswordPlaceholder': 'Passwort (Min. 6 Zeichen)',
            'index.regInvitePlaceholder': 'Invite Code (z.B. INV-...)',
            'index.regInviteHint': 'Exklusiver Zugangscode erforderlich.',
            'index.inviteHelpTitleHtml': '<span>💡</span> Invite Code benötigt',
            'index.inviteHelpBody': 'Schreibe uns eine E-Mail mit einem guten Grund, warum du mitspielen möchtest:',
            'index.regBtn': 'Identität registrieren',
            'index.registering': 'Registriere...',
            'index.supportLinkHtml': '<span>✉️</span> Probleme? Support kontaktieren',
            'index.forgotTitle': 'Passwort zurücksetzen',
            'index.forgotDesc': 'Gib deinen Benutzernamen ein. Wenn eine E-Mail-Adresse hinterlegt ist, senden wir dir einen Reset-Link.',
            'index.forgotUsernamePlaceholder': 'Benutzername',
            'index.forgotSubmit': 'Link anfordern',
            'index.forgotMissingUser': 'Bitte gib deinen Benutzernamen ein.',
            'index.forgotSuccessFallback': 'Anfrage verarbeitet.',
            'index.forgotNetworkError': 'Netzwerkfehler beim Senden.',
            'index.lzbSubtitle': 'Nicht steuerpflichtiges Vermögen',
            'index.lzbHiddenBalance': 'Verstecktes Guthaben (LZB)',
            'index.lzbNormalAccount': 'Normales Konto:',
            'index.lzbAmountLabel': 'Betrag eingeben ($)',
            'index.lzbAmountPlaceholder': 'z.B. 50000000',
            'index.lzbDeposit': '↓ Einzahlen',
            'index.lzbWithdraw': '↑ Abheben',
            'index.lzbInvalidAmount': 'Ungültiger Betrag!',
            'index.adBadge': 'ANZEIGE',
            'index.playerLabel': 'Spieler:',
            'index.currentServerTitle': 'Aktueller Server',
            'index.logout': 'Abmelden',
            'index.hubSubtitle': 'Willkommen im Hub.',
            'index.searchPlaceholder': 'Suche Module...',
            'index.modulesHeading': 'Module',
            'index.strikeBanner': 'STREIK',
            'index.card.shop.title': 'Shop Classic',
            'index.card.shop.desc': 'Der klassische Marktplatz.',
            'index.card.rathaus.title': 'Das Rathaus',
            'index.card.rathaus.desc': 'Steuern & Regierungs-Tools.',
            'index.badge.power': 'MACHT',
            'index.card.gesetzbuch.title': 'Gesetzbuch',
            'index.card.gesetzbuch.desc': 'Die Grundrechte (und Pflichten).',
            'index.card.limazonsuper.title': 'Limazon Super',
            'index.card.limazonsuper.desc': 'Next-Gen Shopping.',
            'index.card.bank.title': 'Limo Bank',
            'index.card.bank.desc': 'Konto, Aktien & Transfers.',
            'index.card.finance.title': 'Exchange',
            'index.card.finance.desc': 'Krypto & Aktien.',
            'index.card.taxes.title': 'Finanzamt',
            'index.card.taxes.desc': 'Vermögensabgabe ab 100M.',
            'index.card.realestate.title': 'Immobilien',
            'index.card.realestate.desc': 'Häuser, WGs & Tresor-Schutz.',
            'index.card.neighborhood.title': 'Nachbarschaft',
            'index.card.neighborhood.desc': 'Andere Spieler besuchen.',
            'index.card.map.title': 'Stadtkarte',
            'index.card.map.desc': 'Interaktive 2D-Weltkarte von Limazon.',
            'index.card.limea.title': 'Limea',
            'index.card.limea.desc': 'Möbel shoppen & Haus einrichten.',
            'index.card.pets.title': 'Haustiere',
            'index.card.pets.desc': 'Adoptieren, füttern & pflegen.',
            'index.card.tierpark.title': 'Tierpark',
            'index.card.tierpark.desc': 'Lass dein Haustier mit anderen spielen.',
            'index.card.jobs.title': 'Job Center',
            'index.card.jobs.desc': 'Karriere machen & verdienen.',
            'index.card.schule.title': 'Limo Schule',
            'index.card.schule.desc': 'Unterricht, Noten & Chaos.',
            'index.card.restaurant.title': "Limo's Diner",
            'index.card.restaurant.desc': 'Energie tanken & Pizza essen.',
            'index.card.teachermon.title': 'Teachermon',
            'index.card.teachermon.desc': 'Das Lehrer-Sammelkartenspiel.',
            'index.card.casino.title': 'Casino',
            'index.card.casino.desc': 'Alles auf Rot.',
            'index.card.limabook.title': 'Limabook',
            'index.card.limabook.desc': 'Das soziale Netzwerk für Limazon.',
            'index.card.games.title': 'Arcade',
            'index.card.games.desc': 'Minigames & Highscores.',
            'index.card.wheel.title': 'Wheel',
            'index.card.wheel.desc': 'Tokens & Gewinne.',
            'index.card.lottery.title': 'Lottery',
            'index.card.lottery.desc': 'Knacke den Jackpot.',
            'index.card.standesamt.title': 'Standesamt',
            'index.card.standesamt.desc': 'Heiraten & Steuervorteile.',
            'index.card.tinda.title': 'Tinda',
            'index.card.tinda.desc': 'Finde dein Match.',
            'index.card.limtube.title': 'LimTube',
            'index.card.limtube.desc': 'Videos streamen & hochladen.',
            'index.card.whatslim.title': 'Whatslim',
            'index.card.whatslim.desc': 'Der Limazon Messenger.',
            'index.card.family.title': 'Family Control',
            'index.card.family.desc': 'Kinder & Adoptionscenter.',
            'index.card.printstudio.title': 'Print Studio',
            'index.card.printstudio.desc': 'Drucke 3D-Modelle & Items.',
            'index.card.news.title': 'Limo News',
            'index.card.news.desc': 'Was passiert in Limazon?',
            'index.card.limterest.title': 'Limterest',
            'index.card.limterest.desc': 'Inspirationen merken & teilen.',
            'index.card.developer.title': 'Developers',
            'index.card.developer.desc': 'API Keys, Repositories & Docs.',
            'index.card.humangrades.title': 'Human Grades',
            'index.card.humangrades.desc': 'Bewerte andere Menschen.',
            'index.card.confessions.title': 'Confessions',
            'index.card.confessions.desc': 'Deine Geheimnisse.',
            'index.card.bundestag.title': 'Bundestag',
            'index.card.bundestag.desc': 'Parteien, Kanzler & Gesetze.',
            'index.card.therapy.title': 'Dr. Limo',
            'index.card.therapy.desc': 'Therapie & Suchtberatung.',
            'index.card.crime.title': 'Untergrund',
            'index.card.crime.desc': 'Überfälle & Dark Market.',
            'index.card.directory.title': 'Meldeamt',
            'index.card.directory.desc': 'User IDs nachschlagen.',
            'index.card.wanted.title': 'Bounty Hub',
            'index.card.wanted.desc': 'Kopfgelder jagen.',
            'index.card.court.title': 'Limo Court',
            'index.card.court.desc': 'Recht & Justiz.',
            'index.card.gangs.title': 'Clans',
            'index.card.gangs.desc': 'Bandenkriege & Reviere.',
            'index.card.mail.title': 'Postfach',
            'index.card.mail.desc': 'System-Mails & Belohnungen.',
            'index.card.logistics.title': 'Limo Post',
            'index.card.logistics.desc': 'Sende Items an Freunde.',
            'index.card.kleinanzeigen.title': 'Limo Kleinanzeigen',
            'index.card.kleinanzeigen.desc': 'Gebrauchtmarkt.',
            'index.card.gewerkschaft.title': 'Gewerkschaft',
            'index.card.gewerkschaft.desc': 'Organisiere Streiks.',
            'index.card.petitions.title': 'Petitionen',
            'index.card.petitions.desc': 'Verändere die Welt.',
            'index.badge.people': 'VOLK',
            'index.card.profile.title': 'Limo ID',
            'index.card.profile.desc': 'Profil & Inventar.',
            'index.card.limoplus.title': 'Limazon+',
            'index.card.limoplus.desc': 'Tägliche Boosts & Abos.',
            'index.card.sharktank.title': 'Die Löwen',
            'index.card.sharktank.desc': 'Pitch dein Startup an die KI-Investoren.',
            'index.card.kirche.title': 'Kirche des Pi',
            'index.card.kirche.desc': 'Ehre die Hardware & Spende.',
            'index.badge.sacred': 'HEILIG',
            'index.card.support.title': 'Support',
            'index.card.support.desc': 'Anträge & Entschädigungen.',
            'index.card.cdn.title': 'CDN Tools',
            'index.card.cdn.desc': 'Eigene Bilder hosten.',
            'index.card.reviews.title': 'Reviews',
            'index.card.reviews.desc': 'Limazon Yelp.',
            'index.card.bugbounty.title': 'Bug Bounty',
            'index.card.bugbounty.desc': 'Fehler finden & Coins verdienen.',
            'index.card.ideabox.title': 'Ideenbox',
            'index.card.ideabox.desc': 'Vorschläge einreichen.',
            'index.card.rights.title': 'Rights',
            'index.card.rights.desc': 'Admin & Gruppen.',
            'index.card.limazondb.title': 'LimazonDB',
            'index.card.limazondb.desc': 'Die Datenbank für alles. Märkte, Stats & Akten.',
            'index.card.stats.title': 'Metriken',
            'index.card.stats.desc': 'Statistiken.',
            'index.card.status.title': 'Status',
            'index.card.status.desc': 'Server Monitor.',
            'index.card.limipedia.title': 'Limipedia',
            'index.card.limipedia.desc': 'Das Wiki.',
            'index.card.halloffame.title': 'Hall of Fame',
            'index.card.halloffame.desc': 'Die reichsten Bürger.',
            'index.footerDisclaimer': 'Limazon.Universe ist ein geschlossenes System. Alle In-Game-Finanzen, Clans und Dienstleistungen besitzen keinen realen Gegenwert.',
            'index.footerAccount': 'Konto',
            'index.footerNetwork': 'Netzwerk',
            'index.footerManagement': 'Management',
            'index.errLoginFailed': 'Login fehlgeschlagen. Bitte versuche es erneut.',
            'index.errGoogleFailed': 'Google Login abgebrochen oder fehlgeschlagen.',
            'index.errGithubFailed': 'GitHub Login abgebrochen oder fehlgeschlagen.',
            'index.errDiscordFailed': 'Discord Login abgebrochen oder fehlgeschlagen.',
            'index.errLoginNetwork': 'Netzwerkfehler beim Login.',
            'index.errPasskeyAborted': 'Authentifizierung abgebrochen.',
            'index.errPasskeyVerify': 'Verifizierung fehlgeschlagen.',
            'index.errPasskeyFailed': 'Passkey Login fehlgeschlagen.',
            'index.regSuccess': 'Erfolgreich registriert!',
            'index.errInviteInvalid': 'Ungültiger oder fehlender Invite-Code.',
            'index.errRegFailed': 'Registrierung fehlgeschlagen.',
            'index.errRegNetwork': 'Netzwerkfehler bei Registrierung.',

            // Account Hub (themes/account.html)
            'account.connecting': 'Verbinde mit Limazon...',
            'account.loginTitle': 'Limazon Login',
            'account.usernameLabel': 'Benutzername',
            'account.usernamePlaceholder': 'Dein Username',
            'account.passwordLabel': 'Passwort',
            'account.passwordPlaceholder': 'Dein Passwort',
            'account.signIn': 'Anmelden',
            'account.noAccountHint': 'Noch keinen Account? Registrierung ist im Hauptmenü.',
            'account.title': 'Mein Konto',
            'account.logout': 'Ausloggen',
            'account.statBalance': 'Guthaben',
            'account.statTokens': 'Tokens',
            'account.statSchufa': 'Schufa',
            'account.tabOverview': 'Übersicht',
            'account.tabSecurity': 'Sicherheit & Daten',
            'account.tabDanger': 'Gefahrenzone',
            'account.sectionProfile': '👤 Profil anpassen',
            'account.bioLabel': 'Bio (Über mich)',
            'account.bioPlaceholder': 'Erzähl etwas über dich...',
            'account.pronounsLabel': 'Pronomen',
            'account.pronounsPlaceholder': 'z. B. sie/ihr, er/ihn, they/them',
            'account.genderLabel': 'Geschlecht',
            'account.genderPlaceholder': 'z. B. weiblich, männlich, non-binary',
            'account.sexualityLabel': 'Sexualität',
            'account.sexualityPlaceholder': 'z. B. hetero, bi, gay, pan, ace',
            'account.languageLabel': 'Sprache (Oberfläche DE/EN & KI-Dialoge)',
            'account.publicInventory': 'Inventar öffentlich anzeigen?',
            'account.sectionAchievements': '🏆 Achievements',
            'account.noBadges': 'Keine Abzeichen.',
            'account.sectionAdmin': '⚡ Spezial / Admin',
            'account.sectionOAuth': '🔗 Verknüpfte Konten',
            'account.oauthDesc': 'Verbinde dein Limazon-Konto mit Drittanbietern für einen sicheren 1-Klick-Login.',
            'account.sectionPasskeys': '🛡️ Passkeys (WebAuthn)',
            'account.passkeysDesc': 'Verknüpfe dieses Gerät (Fingerabdruck, FaceID oder Windows Hello) für einen ultraschnellen und sicheren Login ohne Passwort.',
            'account.registerPasskey': '+ Aktuelles Gerät registrieren',
            'account.sectionRecoveryEmail': '📧 Wiederherstellungs-E-Mail',
            'account.recoveryEmailDesc': 'Hinterlege eine E-Mail-Adresse, um dein Passwort zurückzusetzen, falls du es mal vergisst.',
            'account.emailLabel': 'E-Mail-Adresse',
            'account.emailPlaceholder': 'deine.e-mail@beispiel.de',
            'account.saveEmail': 'E-Mail speichern',
            'account.sectionCredentials': '🔑 Klassische Zugangsdaten',
            'account.changeUsernameLabel': 'Benutzernamen ändern',
            'account.newUsernamePlaceholder': 'Neuer Username',
            'account.confirmPasswordPlaceholder': 'Passwort zur Bestätigung',
            'account.changePasswordLabel': 'Passwort ändern',
            'account.currentPasswordPlaceholder': 'Aktuelles Passwort',
            'account.newPasswordPlaceholder': 'Neues Passwort',
            'account.confirmNewPasswordPlaceholder': 'Bestätigen',
            'account.sectionGdpr': '📦 Daten & Datenschutz (DSGVO)',
            'account.gdprDesc': 'Lade eine vollständige Kopie deiner Account-Daten herunter. Du kannst die Datei danach hier im Offline-Visualisierer ansehen.',
            'account.downloadExport': '📥 Meine Daten herunterladen (.json)',
            'account.visualizerTitle': '👁️ Offline Visualisierer',
            'account.visualizerDesc': 'Wähle deine heruntergeladene .json Datei aus. Die Daten werden nur in deinem Browser gelesen und nicht erneut hochgeladen.',
            'account.sectionDelete': '⚠️ Account löschen',
            'account.deleteWarning': 'Diese Aktion ist endgültig.',
            'account.deleteConfirmTitle': 'Wirklich löschen?',
            'account.deleteConfirmBtn': 'LÖSCHEN',
            'account.roleAdmin': 'Administrator 🛡️',
            'account.roleMember': 'Mitglied',
            'account.serverUnreachable': 'Server nicht erreichbar',
            'account.errSave': 'Fehler beim Speichern',
            'account.emailSaved': 'E-Mail gespeichert!',
            'account.settingSaved': 'Einstellung gespeichert',
            'account.errNameTooShort': 'Der Name ist zu kurz.',
            'account.errEnterConfirmPw': 'Bitte Passwort zur Bestätigung eingeben.',
            'account.usernameChanged': 'Geändert! Bitte neu einloggen.',
            'account.errChange': 'Fehler beim Ändern',
            'account.errPwMismatch': 'Passwörter stimmen nicht überein.',
            'account.pwChanged': 'Passwort geändert!',
            'account.errEnterPw': 'Bitte Passwort eingeben.',
            'account.accountDeleted': 'Account gelöscht. Auf Wiedersehen!',
            'account.errDelete': 'Fehler beim Löschen',
            'account.exportGenerating': 'Export wird generiert... Bitte warten.',
            'account.exportStarted': 'Download erfolgreich gestartet!',
            'account.errExport': 'Fehler beim Erstellen des Exports.',
            'account.errExportNetwork': 'Netzwerkfehler beim Export.',
            'account.errInvalidJson': 'Ungültige JSON Datei!',
            'account.errAlreadyLinked': 'Dieses Konto ist bereits mit einem anderen Limazon Account verknüpft!',
            'account.linkedSuccess': 'Konto erfolgreich verknüpft!',
            'account.savePwTip': "Tipp: Logge dich über '+' in der Leiste ein, um das Passwort zu speichern.",

            // Profile (themes/profile.html)
            'profile.searchPlaceholder': 'User suchen...',
            'profile.editButton': '⚙️ Profil & Einstellungen',
            'profile.inventoryTitle': 'Inventar',
            'profile.inventoryPrivate': '🔒 Dieses Inventar ist privat.',
            'profile.inventoryEmpty': 'Leer. Nichts als Staub.',
            'profile.achievementsTitle': 'Achievements',
            'profile.editModalTitle': 'Profil bearbeiten',
            'profile.bioLabel': 'Deine Bio',
            'profile.bioPlaceholder': 'Schreibe etwas...',
            'profile.pronounsLabel': 'Pronomen',
            'profile.pronounsPlaceholder': 'sie/ihr, er/ihn...',
            'profile.genderLabel': 'Geschlecht',
            'profile.genderPlaceholder': 'weiblich, ...',
            'profile.sexualityLabel': 'Sexualität',
            'profile.sexualityPlaceholder': 'hetero, bi...',
            'profile.languageLabel': 'Sprache',
            'profile.publicInventoryTitle': 'Inventar öffentlich?',
            'profile.publicInventoryDesc': 'Andere können deine Items sehen.',
            'profile.noBio': 'Keine Beschreibung vorhanden.',
            'profile.userNotFound': 'User nicht gefunden',
            'profile.errSave': 'Fehler beim Speichern.',
            'profile.errConnection': 'Verbindungsfehler',
            'profile.joinedSince': 'Seit {date}'
        },
        en: {
            // Common
            'common.save': 'Save',
            'common.saving': 'Saving...',
            'common.saved': 'Saved!',
            'common.cancel': 'Cancel',
            'common.delete': 'Delete',
            'common.change': 'Change',
            'common.back': 'Back',
            'common.backHub': '← Hub',
            'common.loading': 'Loading...',
            'common.error': 'Error',
            'common.networkError': 'Network error',
            'common.serverError': 'Server error',
            'common.language': 'Language',
            'common.languageLabel': 'Language',

            // Global Strike / Disabled Overlay (limo-global.js)
            'global.accessDenied': 'ACCESS DENIED',
            'global.moduleLocked': 'Module locked',
            'global.moduleDisabled': 'MODULE DISABLED',
            'global.moduleDisabledMsg': 'The server administrator has disabled this feature for this instance.',
            'global.modulePrefix': 'MODULE: {module}',
            'global.inNameOf': '🏴 On behalf of: {name}',
            'global.endLabel': 'Ends:',
            'global.understood': 'Understood',

            // Index / Hub (index.html)
            'index.authSubtitle': 'Identification required.',
            'index.tabLogin': 'Login',
            'index.tabRegister': 'Register',
            'index.serverInstance': 'Server Instance',
            'index.instanceMain': 'Main Server',
            'index.instanceRust': 'Rust',
            'index.instanceTest': 'Test Server',
            'index.loginUsernamePlaceholder': 'Username or E-Mail',
            'index.loginPasswordPlaceholder': 'Password',
            'index.rememberMe': 'Remember me',
            'index.forgotPassword': 'Forgot password?',
            'index.loginBtn': 'Enter System',
            'index.loggingIn': 'Connecting...',
            'index.quickLogin': 'Quick Login',
            'index.passkeyBtnHtml': '<span class="text-xl">🛡️</span> Passkey',
            'index.passkeyWaiting': 'Waiting for passkey...',
            'index.regUsernamePlaceholder': 'Username (min. 3 chars)',
            'index.regEmailPlaceholder': 'E-Mail address (optional)',
            'index.regPasswordPlaceholder': 'Password (min. 6 chars)',
            'index.regInvitePlaceholder': 'Invite Code (e.g. INV-...)',
            'index.regInviteHint': 'Exclusive access code required.',
            'index.inviteHelpTitleHtml': '<span>💡</span> Invite Code required',
            'index.inviteHelpBody': 'Send us an email with a good reason why you want to join:',
            'index.regBtn': 'Register Identity',
            'index.registering': 'Registering...',
            'index.supportLinkHtml': '<span>✉️</span> Issues? Contact Support',
            'index.forgotTitle': 'Reset Password',
            'index.forgotDesc': 'Enter your username. If an email address is on file, we will send you a reset link.',
            'index.forgotUsernamePlaceholder': 'Username',
            'index.forgotSubmit': 'Request Link',
            'index.forgotMissingUser': 'Please enter your username.',
            'index.forgotSuccessFallback': 'Request processed.',
            'index.forgotNetworkError': 'Network error while sending.',
            'index.lzbSubtitle': 'Tax-exempt Assets',
            'index.lzbHiddenBalance': 'Hidden Balance (LZB)',
            'index.lzbNormalAccount': 'Normal Account:',
            'index.lzbAmountLabel': 'Enter Amount ($)',
            'index.lzbAmountPlaceholder': 'e.g. 50000000',
            'index.lzbDeposit': '↓ Deposit',
            'index.lzbWithdraw': '↑ Withdraw',
            'index.lzbInvalidAmount': 'Invalid amount!',
            'index.adBadge': 'AD',
            'index.playerLabel': 'Player:',
            'index.currentServerTitle': 'Current Server',
            'index.logout': 'Log out',
            'index.hubSubtitle': 'Welcome to the Hub.',
            'index.searchPlaceholder': 'Search modules...',
            'index.modulesHeading': 'Modules',
            'index.strikeBanner': 'STRIKE',
            'index.card.shop.title': 'Shop Classic',
            'index.card.shop.desc': 'The classic marketplace.',
            'index.card.rathaus.title': 'City Hall',
            'index.card.rathaus.desc': 'Taxes & government tools.',
            'index.badge.power': 'POWER',
            'index.card.gesetzbuch.title': 'Law Book',
            'index.card.gesetzbuch.desc': 'Fundamental rights (and duties).',
            'index.card.limazonsuper.title': 'Limazon Super',
            'index.card.limazonsuper.desc': 'Next-Gen Shopping.',
            'index.card.bank.title': 'Limo Bank',
            'index.card.bank.desc': 'Account, stocks & transfers.',
            'index.card.finance.title': 'Exchange',
            'index.card.finance.desc': 'Crypto & stocks.',
            'index.card.taxes.title': 'Tax Office',
            'index.card.taxes.desc': 'Wealth tax from 100M.',
            'index.card.realestate.title': 'Real Estate',
            'index.card.realestate.desc': 'Houses, shared flats & vault protection.',
            'index.card.neighborhood.title': 'Neighborhood',
            'index.card.neighborhood.desc': 'Visit other players.',
            'index.card.map.title': 'City Map',
            'index.card.map.desc': 'Interactive 2D world map of Limazon.',
            'index.card.limea.title': 'Limea',
            'index.card.limea.desc': 'Shop furniture & furnish your home.',
            'index.card.pets.title': 'Pets',
            'index.card.pets.desc': 'Adopt, feed & care.',
            'index.card.tierpark.title': 'Pet Park',
            'index.card.tierpark.desc': 'Let your pet play with others.',
            'index.card.jobs.title': 'Job Center',
            'index.card.jobs.desc': 'Build your career & earn money.',
            'index.card.schule.title': 'Limo School',
            'index.card.schule.desc': 'Classes, grades & chaos.',
            'index.card.restaurant.title': "Limo's Diner",
            'index.card.restaurant.desc': 'Recharge energy & eat pizza.',
            'index.card.teachermon.title': 'Teachermon',
            'index.card.teachermon.desc': 'The teacher trading card game.',
            'index.card.casino.title': 'Casino',
            'index.card.casino.desc': 'All on red.',
            'index.card.limabook.title': 'Limabook',
            'index.card.limabook.desc': 'The social network for Limazon.',
            'index.card.games.title': 'Arcade',
            'index.card.games.desc': 'Minigames & highscores.',
            'index.card.wheel.title': 'Wheel',
            'index.card.wheel.desc': 'Tokens & prizes.',
            'index.card.lottery.title': 'Lottery',
            'index.card.lottery.desc': 'Hit the jackpot.',
            'index.card.standesamt.title': 'Registry Office',
            'index.card.standesamt.desc': 'Get married & tax benefits.',
            'index.card.tinda.title': 'Tinda',
            'index.card.tinda.desc': 'Find your match.',
            'index.card.limtube.title': 'LimTube',
            'index.card.limtube.desc': 'Stream & upload videos.',
            'index.card.whatslim.title': 'Whatslim',
            'index.card.whatslim.desc': 'The Limazon messenger.',
            'index.card.family.title': 'Family Control',
            'index.card.family.desc': 'Children & adoption center.',
            'index.card.printstudio.title': 'Print Studio',
            'index.card.printstudio.desc': 'Print 3D models & items.',
            'index.card.news.title': 'Limo News',
            'index.card.news.desc': "What's happening in Limazon?",
            'index.card.limterest.title': 'Limterest',
            'index.card.limterest.desc': 'Save & share inspirations.',
            'index.card.developer.title': 'Developers',
            'index.card.developer.desc': 'API keys, repositories & docs.',
            'index.card.humangrades.title': 'Human Grades',
            'index.card.humangrades.desc': 'Rate other people.',
            'index.card.confessions.title': 'Confessions',
            'index.card.confessions.desc': 'Your secrets.',
            'index.card.bundestag.title': 'Parliament',
            'index.card.bundestag.desc': 'Parties, chancellor & laws.',
            'index.card.therapy.title': 'Dr. Limo',
            'index.card.therapy.desc': 'Therapy & addiction counseling.',
            'index.card.crime.title': 'Underground',
            'index.card.crime.desc': 'Heists & dark market.',
            'index.card.directory.title': 'Directory',
            'index.card.directory.desc': 'Look up user IDs.',
            'index.card.wanted.title': 'Bounty Hub',
            'index.card.wanted.desc': 'Hunt bounties.',
            'index.card.court.title': 'Limo Court',
            'index.card.court.desc': 'Law & justice.',
            'index.card.gangs.title': 'Clans',
            'index.card.gangs.desc': 'Gang wars & turf.',
            'index.card.mail.title': 'Mailbox',
            'index.card.mail.desc': 'System mails & rewards.',
            'index.card.logistics.title': 'Limo Post',
            'index.card.logistics.desc': 'Send items to friends.',
            'index.card.kleinanzeigen.title': 'Limo Classifieds',
            'index.card.kleinanzeigen.desc': 'Second-hand market.',
            'index.card.gewerkschaft.title': 'Labor Union',
            'index.card.gewerkschaft.desc': 'Organize strikes.',
            'index.card.petitions.title': 'Petitions',
            'index.card.petitions.desc': 'Change the world.',
            'index.badge.people': 'PEOPLE',
            'index.card.profile.title': 'Limo ID',
            'index.card.profile.desc': 'Profile & inventory.',
            'index.card.limoplus.title': 'Limazon+',
            'index.card.limoplus.desc': 'Daily boosts & subscriptions.',
            'index.card.sharktank.title': 'Shark Tank',
            'index.card.sharktank.desc': 'Pitch your startup to AI investors.',
            'index.card.kirche.title': 'Church of Pi',
            'index.card.kirche.desc': 'Honor the hardware & donate.',
            'index.badge.sacred': 'SACRED',
            'index.card.support.title': 'Support',
            'index.card.support.desc': 'Requests & compensation.',
            'index.card.cdn.title': 'CDN Tools',
            'index.card.cdn.desc': 'Host your own images.',
            'index.card.reviews.title': 'Reviews',
            'index.card.reviews.desc': 'Limazon Yelp.',
            'index.card.bugbounty.title': 'Bug Bounty',
            'index.card.bugbounty.desc': 'Find bugs & earn coins.',
            'index.card.ideabox.title': 'Idea Box',
            'index.card.ideabox.desc': 'Submit suggestions.',
            'index.card.rights.title': 'Rights',
            'index.card.rights.desc': 'Admin & groups.',
            'index.card.limazondb.title': 'LimazonDB',
            'index.card.limazondb.desc': 'The database for everything. Markets, stats & records.',
            'index.card.stats.title': 'Metrics',
            'index.card.stats.desc': 'Statistics.',
            'index.card.status.title': 'Status',
            'index.card.status.desc': 'Server monitor.',
            'index.card.limipedia.title': 'Limipedia',
            'index.card.limipedia.desc': 'The wiki.',
            'index.card.halloffame.title': 'Hall of Fame',
            'index.card.halloffame.desc': 'The richest citizens.',
            'index.footerDisclaimer': 'Limazon.Universe is a closed system. All in-game finances, clans, and services have no real-world value.',
            'index.footerAccount': 'Account',
            'index.footerNetwork': 'Network',
            'index.footerManagement': 'Management',
            'index.errLoginFailed': 'Login failed. Please try again.',
            'index.errGoogleFailed': 'Google login cancelled or failed.',
            'index.errGithubFailed': 'GitHub login cancelled or failed.',
            'index.errDiscordFailed': 'Discord login cancelled or failed.',
            'index.errLoginNetwork': 'Network error during login.',
            'index.errPasskeyAborted': 'Authentication aborted.',
            'index.errPasskeyVerify': 'Verification failed.',
            'index.errPasskeyFailed': 'Passkey login failed.',
            'index.regSuccess': 'Successfully registered!',
            'index.errInviteInvalid': 'Invalid or missing invite code.',
            'index.errRegFailed': 'Registration failed.',
            'index.errRegNetwork': 'Network error during registration.',

            // Account Hub (themes/account.html)
            'account.connecting': 'Connecting to Limazon...',
            'account.loginTitle': 'Limazon Login',
            'account.usernameLabel': 'Username',
            'account.usernamePlaceholder': 'Your username',
            'account.passwordLabel': 'Password',
            'account.passwordPlaceholder': 'Your password',
            'account.signIn': 'Sign in',
            'account.noAccountHint': 'No account yet? Registration is available on the main menu.',
            'account.title': 'My Account',
            'account.logout': 'Log out',
            'account.statBalance': 'Balance',
            'account.statTokens': 'Tokens',
            'account.statSchufa': 'Credit Score',
            'account.tabOverview': 'Overview',
            'account.tabSecurity': 'Security & Data',
            'account.tabDanger': 'Danger Zone',
            'account.sectionProfile': '👤 Edit Profile',
            'account.bioLabel': 'Bio (About me)',
            'account.bioPlaceholder': 'Tell something about yourself...',
            'account.pronounsLabel': 'Pronouns',
            'account.pronounsPlaceholder': 'e.g. she/her, he/him, they/them',
            'account.genderLabel': 'Gender',
            'account.genderPlaceholder': 'e.g. female, male, non-binary',
            'account.sexualityLabel': 'Sexuality',
            'account.sexualityPlaceholder': 'e.g. straight, bi, gay, pan, ace',
            'account.languageLabel': 'Language (UI DE/EN & AI Dialogs)',
            'account.publicInventory': 'Show inventory publicly?',
            'account.sectionAchievements': '🏆 Achievements',
            'account.noBadges': 'No badges.',
            'account.sectionAdmin': '⚡ Special / Admin',
            'account.sectionOAuth': '🔗 Linked Accounts',
            'account.oauthDesc': 'Connect your Limazon account with third-party providers for a secure 1-click login.',
            'account.sectionPasskeys': '🛡️ Passkeys (WebAuthn)',
            'account.passkeysDesc': 'Link this device (Fingerprint, FaceID, or Windows Hello) for fast, passwordless login.',
            'account.registerPasskey': '+ Register current device',
            'account.sectionRecoveryEmail': '📧 Recovery E-Mail',
            'account.recoveryEmailDesc': 'Add an email address to reset your password if you ever forget it.',
            'account.emailLabel': 'E-Mail Address',
            'account.emailPlaceholder': 'your.email@example.com',
            'account.saveEmail': 'Save E-Mail',
            'account.sectionCredentials': '🔑 Classic Credentials',
            'account.changeUsernameLabel': 'Change Username',
            'account.newUsernamePlaceholder': 'New username',
            'account.confirmPasswordPlaceholder': 'Password to confirm',
            'account.changePasswordLabel': 'Change Password',
            'account.currentPasswordPlaceholder': 'Current password',
            'account.newPasswordPlaceholder': 'New password',
            'account.confirmNewPasswordPlaceholder': 'Confirm',
            'account.sectionGdpr': '📦 Data & Privacy (GDPR)',
            'account.gdprDesc': 'Download a complete copy of your account data. You can inspect the file below using the offline viewer.',
            'account.downloadExport': '📥 Download my data (.json)',
            'account.visualizerTitle': '👁️ Offline Viewer',
            'account.visualizerDesc': 'Select your downloaded .json file. Data is only read locally in your browser and never re-uploaded.',
            'account.sectionDelete': '⚠️ Delete Account',
            'account.deleteWarning': 'This action is permanent.',
            'account.deleteConfirmTitle': 'Really delete?',
            'account.deleteConfirmBtn': 'DELETE',
            'account.roleAdmin': 'Administrator 🛡️',
            'account.roleMember': 'Member',
            'account.serverUnreachable': 'Server unreachable',
            'account.errSave': 'Error while saving',
            'account.emailSaved': 'E-Mail saved!',
            'account.settingSaved': 'Setting saved',
            'account.errNameTooShort': 'Username is too short.',
            'account.errEnterConfirmPw': 'Please enter your password to confirm.',
            'account.usernameChanged': 'Changed! Please log in again.',
            'account.errChange': 'Error while updating',
            'account.errPwMismatch': 'Passwords do not match.',
            'account.pwChanged': 'Password changed!',
            'account.errEnterPw': 'Please enter your password.',
            'account.accountDeleted': 'Account deleted. Goodbye!',
            'account.errDelete': 'Error while deleting',
            'account.exportGenerating': 'Generating export... Please wait.',
            'account.exportStarted': 'Download started successfully!',
            'account.errExport': 'Error creating export.',
            'account.errExportNetwork': 'Network error during export.',
            'account.errInvalidJson': 'Invalid JSON file!',
            'account.errAlreadyLinked': 'This account is already linked to another Limazon account!',
            'account.linkedSuccess': 'Account linked successfully!',
            'account.savePwTip': "Tip: Log in via '+' in the sidebar to save your password.",

            // Profile (themes/profile.html)
            'profile.searchPlaceholder': 'Search user...',
            'profile.editButton': '⚙️ Profile & Settings',
            'profile.inventoryTitle': 'Inventory',
            'profile.inventoryPrivate': '🔒 This inventory is private.',
            'profile.inventoryEmpty': 'Empty. Nothing but dust.',
            'profile.achievementsTitle': 'Achievements',
            'profile.editModalTitle': 'Edit Profile',
            'profile.bioLabel': 'Your Bio',
            'profile.bioPlaceholder': 'Write something...',
            'profile.pronounsLabel': 'Pronouns',
            'profile.pronounsPlaceholder': 'she/her, he/him...',
            'profile.genderLabel': 'Gender',
            'profile.genderPlaceholder': 'female, ...',
            'profile.sexualityLabel': 'Sexuality',
            'profile.sexualityPlaceholder': 'straight, bi...',
            'profile.languageLabel': 'Language',
            'profile.publicInventoryTitle': 'Public inventory?',
            'profile.publicInventoryDesc': 'Others can see your items.',
            'profile.noBio': 'No description provided.',
            'profile.userNotFound': 'User not found',
            'profile.errSave': 'Error while saving.',
            'profile.errConnection': 'Connection error',
            'profile.joinedSince': 'Since {date}'
        }
    };

    function normalizeUiLang(lang) {
        if (!lang || typeof lang !== 'string') return 'de';
        const lower = lang.trim().toLowerCase();
        if (lower.startsWith('en')) return 'en';
        if (SUPPORTED_UI_LANGS.includes(lower)) return lower;
        return 'de';
    }

    function getRawLanguage() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored && stored !== 'undefined' && stored !== 'null') {
                return stored.trim().toLowerCase();
            }
        } catch (e) {}
        const navLang = (navigator.language || navigator.userLanguage || 'de').toLowerCase();
        return navLang.startsWith('en') ? 'en' : 'de';
    }

    function getLanguage() {
        return normalizeUiLang(getRawLanguage());
    }

    function t(key, vars = {}) {
        const lang = getLanguage();
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
        let str = (dict && Object.prototype.hasOwnProperty.call(dict, key))
            ? dict[key]
            : (Object.prototype.hasOwnProperty.call(TRANSLATIONS.de, key) ? TRANSLATIONS.de[key] : key);

        if (vars && typeof vars === 'object') {
            Object.keys(vars).forEach((k) => {
                str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
            });
        }
        return str;
    }

    function updateSwitchers(uiLang) {
        if (typeof document === 'undefined') return;
        document.querySelectorAll('[data-lang-switcher]').forEach((el) => {
            if (el.value !== uiLang) {
                el.value = uiLang;
            }
        });
    }

    function hasKey(key) {
        if (!key) return false;
        const lang = getLanguage();
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
        return (dict && Object.prototype.hasOwnProperty.call(dict, key)) ||
            Object.prototype.hasOwnProperty.call(TRANSLATIONS.de, key);
    }

    function applyTranslations(root = document) {
        if (!root || typeof root.querySelectorAll !== 'function') return;

        root.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (hasKey(key)) el.textContent = t(key);
        });

        root.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (hasKey(key)) el.innerHTML = t(key);
        });

        root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (hasKey(key)) el.setAttribute('placeholder', t(key));
        });

        root.querySelectorAll('[data-i18n-title]').forEach((el) => {
            const key = el.getAttribute('data-i18n-title');
            if (hasKey(key)) el.setAttribute('title', t(key));
        });

        root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (hasKey(key)) el.setAttribute('aria-label', t(key));
        });

        updateSwitchers(getLanguage());
    }

    function setLanguage(lang, options = {}) {
        const raw = (lang && typeof lang === 'string') ? lang.trim().toLowerCase() : 'de';
        try {
            localStorage.setItem(STORAGE_KEY, raw);
        } catch (e) {}

        const uiLang = normalizeUiLang(raw);
        if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.lang = uiLang;
        }

        applyTranslations();

        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('limazon:languagechange', {
                detail: { lang: uiLang, rawLang: raw }
            }));
        }

        if (options.syncBackend && typeof window !== 'undefined' && window.LIMO_API) {
            fetch(`${window.LIMO_API}/api/profile/edit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language: raw }),
                credentials: 'include'
            }).catch(() => {});
        }

        return uiLang;
    }

    function syncFromUser(user) {
        if (!user || !user.language) return;
        setLanguage(user.language, { syncBackend: false });
    }

    // Set html[lang] immediately before body renders
    if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.lang = getLanguage();
    }

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => applyTranslations());
        } else {
            applyTranslations();
        }
    }

    if (typeof window !== 'undefined') {
        window.LIMO_I18N = {
            STORAGE_KEY,
            SUPPORTED_UI_LANGS,
            TRANSLATIONS,
            getLanguage,
            getRawLanguage,
            setLanguage,
            syncFromUser,
            t,
            applyTranslations
        };
    }
})();
