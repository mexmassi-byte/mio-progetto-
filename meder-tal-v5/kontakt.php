<?php
// Meder & Tal: nimmt das Kontaktformular an und schickt es der Kanzlei per E-Mail. Gespeichert wird nichts.
// Braucht einen Hoster mit PHP und mail() (IONOS, Strato, All-Inkl und die meisten klassischen Hoster).

const AN  = 'info@medertal.com';          // hierhin gehen die Anfragen
const VON = 'info@medertal.com';          // Absender, eine Adresse der Domain, auf der die Seite läuft
const THEMA_MAX = 80; const NAME_MAX = 120; const TEXT_MAX = 2000;

$sprache = (($_POST['lang'] ?? '') === 'en') ? 'en' : 'de';
$zurueck = $sprache === 'en' ? 'en/contact.html' : 'kontakt.html';
$alsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function fertig(int $code, bool $ok, string $zurueck, bool $json): void {
  if ($json) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok]);
  } else {
    header('Location: ' . $zurueck . ($ok ? '#gesendet' : '#fehler'), true, 303);   // ohne JavaScript: die Seite zeigt die passende Antwort
  }
  exit;
}

// Wer die Adresse direkt öffnet, kommt zum Formular, ohne Fehlermeldung
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  header('Allow: POST');
  if (!$alsJson) { header('Location: ' . $zurueck, true, 303); exit; }
  fertig(405, false, $zurueck, true);
}

// Ein Feld, das Menschen nicht sehen: Bots füllen es aus, bekommen ein höfliches „ok“, und es wird nichts verschickt
if (trim((string)($_POST['website'] ?? '')) !== '') fertig(200, true, $zurueck, $alsJson);

// eine Zeile, keine Steuerzeichen, begrenzte Länge
$zeile = function ($v, int $max): string {
  $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v);
  return mb_substr(trim($v ?? ''), 0, $max);
};
$name  = $zeile($_POST['name'] ?? '', NAME_MAX);
$email = $zeile($_POST['email'] ?? '', 254);
$thema = $zeile($_POST['topic'] ?? '', THEMA_MAX);
$text  = mb_substr(trim(str_replace("\r", '', (string)($_POST['message'] ?? ''))), 0, TEXT_MAX);

if (mb_strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL)) fertig(422, false, $zurueck, $alsJson);

$betreff = ($sprache === 'en' ? 'Website enquiry' : 'Anfrage über die Website') . ($thema !== '' ? ': ' . $thema : '');
$inhalt = implode("\n", [
  ($sprache === 'en' ? 'Topic' : 'Thema') . ': ' . ($thema !== '' ? $thema : '-'),
  'Name: ' . $name,
  ($sprache === 'en' ? 'Email' : 'E-Mail') . ': ' . $email,
  ($sprache === 'en' ? 'Language' : 'Sprache') . ': ' . $sprache,
  '',
  $text !== '' ? $text : ($sprache === 'en' ? '(no message)' : '(keine Nachricht)'),
]);
$kopf = implode("\r\n", [
  'From: =?UTF-8?B?' . base64_encode('Website Meder & Tal') . '?= <' . VON . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
]);
$verschickt = @mail(AN, '=?UTF-8?B?' . base64_encode($betreff) . '?=', $inhalt, $kopf, '-f' . VON);
fertig($verschickt ? 200 : 500, $verschickt, $zurueck, $alsJson);
