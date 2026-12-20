<?php
// Meder & Tal: receives the contact form and sends it to the firm by email. Nothing is stored.
// Needs a host with PHP and mail() (IONOS, Strato, All-Inkl and most classic hosts).

const TO        = 'info@medertal.com';          // where requests go
const FROM      = 'info@medertal.com';          // sender; use an address of the domain the site runs on
const TOPICS_MAX = 80; const NAME_MAX = 120; const MSG_MAX = 2000;

$lang = (($_POST['lang'] ?? '') === 'en') ? 'en' : 'de';
$back = $lang === 'en' ? 'en/contact.html' : 'kontakt.html';
$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function done(int $code, bool $ok, string $back, bool $json): void {
  if ($json) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok]);
  } else {
    header('Location: ' . $back . ($ok ? '?gesendet=1' : '?fehler=1') . '#hero-h', true, 303);
  }
  exit;
}

// someone who opens this address directly is sent to the form, without an error message
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  header('Allow: POST');
  if (!$wantsJson) { header('Location: ' . $back, true, 303); exit; }
  done(405, false, $back, true);
}

// a field people never see: bots fill it in, they get a polite "ok" and nothing is sent
if (trim((string)($_POST['website'] ?? '')) !== '') done(200, true, $back, $wantsJson);

// one line, no control characters, limited length
$line = function ($v, int $max): string {
  $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v);
  return mb_substr(trim($v ?? ''), 0, $max);
};
$name  = $line($_POST['name'] ?? '', NAME_MAX);
$email = $line($_POST['email'] ?? '', 254);
$topic = $line($_POST['topic'] ?? '', TOPICS_MAX);
$msg   = mb_substr(trim(str_replace("\r", '', (string)($_POST['message'] ?? ''))), 0, MSG_MAX);

if (mb_strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(422, false, $back, $wantsJson);

$subject = ($lang === 'en' ? 'Website enquiry' : 'Anfrage über die Website') . ($topic !== '' ? ': ' . $topic : '');
$body = implode("\n", [
  ($lang === 'en' ? 'Topic' : 'Thema') . ': ' . ($topic !== '' ? $topic : '-'),
  'Name: ' . $name,
  ($lang === 'en' ? 'Email' : 'E-Mail') . ': ' . $email,
  ($lang === 'en' ? 'Language' : 'Sprache') . ': ' . $lang,
  '',
  $msg !== '' ? $msg : ($lang === 'en' ? '(no message)' : '(keine Nachricht)'),
]);
$headers = implode("\r\n", [
  'From: =?UTF-8?B?' . base64_encode('Website Meder & Tal') . '?= <' . FROM . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
]);
$sent = @mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM);
done($sent ? 200 : 500, $sent, $back, $wantsJson);
