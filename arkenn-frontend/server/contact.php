<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error'=>'Method not allowed']); exit; }
if (($_SERVER['CONTENT_LENGTH'] ?? 0) > 12000) { http_response_code(413); echo json_encode(['error'=>'Request too large']); exit; }
$data=json_decode(file_get_contents('php://input'),true);
if (!is_array($data)) { http_response_code(400); echo json_encode(['error'=>'Invalid request']); exit; }
$name=trim((string)($data['name']??''));$email=trim((string)($data['email']??''));$phone=trim((string)($data['phone']??''));$message=trim((string)($data['message']??''));$service=trim((string)($data['service']??''));$business=trim((string)($data['business']??''));
if (strlen($name)<2 || strlen($name)>150 || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($phone)<8 || strlen($phone)>30 || strlen($message)<15 || strlen($message)>5000 || strlen($service)<1 || empty($data['consent'])) { http_response_code(422); echo json_encode(['error'=>'Please check the required fields']); exit; }
// This endpoint is intentionally disabled until a secure mail transport and rate limiter are configured.
// Do not replace this with PHP mail() and claim delivery; use authenticated SMTP with a server-side library.
http_response_code(503);echo json_encode(['error'=>'Enquiries are not yet enabled. Please try again after the company mailbox is configured.']);
