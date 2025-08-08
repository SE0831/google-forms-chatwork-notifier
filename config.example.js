{\rtf1\ansi\ansicpg932\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // ====================================\
// \uc0\u35373 \u23450 \u12501 \u12449 \u12452 \u12523 \u12398 \u12469 \u12531 \u12503 \u12523 \
// \uc0\u12371 \u12398 \u12501 \u12449 \u12452 \u12523 \u12434 \u12467 \u12500 \u12540 \u12375 \u12390  config.js \u12392 \u12375 \u12390 \u20445 \u23384 \u12375 \u12289 \
// \uc0\u23455 \u38555 \u12398 \u20516 \u12434 \u20837 \u21147 \u12375 \u12390 \u12367 \u12384 \u12373 \u12356 \
// ====================================\
\
const CONFIG_EXAMPLE = \{\
  // ChatWork API\uc0\u35373 \u23450 \
  CHATWORK_API_TOKEN: 'YOUR_CHATWORK_API_TOKEN_HERE',\
  CHATWORK_ROOM_ID: 'YOUR_CHATWORK_ROOM_ID_HERE',\
  \
  // \uc0\u36890 \u30693 \u35373 \u23450 \
  NOTIFICATION: \{\
    // \uc0\u32202 \u24613 \u21028 \u23450 \u12461 \u12540 \u12527 \u12540 \u12489 \
    urgentKeywords: ['\uc0\u32202 \u24613 ', '\u33267 \u24613 ', '\u20572 \u27490 ', '\u21205 \u12363 \u12394 \u12356 ', '\u12456 \u12521 \u12540 ', '\u19981 \u20855 \u21512 '],\
    \
    // \uc0\u12499 \u12472 \u12493 \u12473 \u37325 \u35201 \u24230 \u12461 \u12540 \u12527 \u12540 \u12489 \
    businessKeywords: ['\uc0\u35211 \u31309 ', '\u23566 \u20837 ', '\u36092 \u20837 ', '\u22865 \u32004 '],\
    \
    // \uc0\u12513 \u12531 \u12471 \u12519 \u12531 \u35373 \u23450 \u65288 \u12458 \u12503 \u12471 \u12519 \u12531 \u65289 \
    // ChatWork\uc0\u12398 To\u35352 \u27861 \u12434 \u20351 \u29992  \u20363 : '[To:1234567]'\
    mentionUserId: ''\
  \},\
  \
  // \uc0\u12473 \u12503 \u12524 \u12483 \u12489 \u12471 \u12540 \u12488 \u35373 \u23450 \u65288 \u12458 \u12503 \u12471 \u12519 \u12531 \u65289 \
  SPREADSHEET: \{\
    // Google\uc0\u12473 \u12503 \u12524 \u12483 \u12489 \u12471 \u12540 \u12488 \u12398 ID\
    // URL\uc0\u12398  /d/ \u12392  /edit \u12398 \u38291 \u12398 \u25991 \u23383 \u21015 \
    spreadsheetId: '',\
    \
    // \uc0\u35352 \u37682 \u12377 \u12427 \u12471 \u12540 \u12488 \u21517 \
    sheetName: '\uc0\u21839 \u12356 \u21512 \u12431 \u12379 \u19968 \u35239 '\
  \},\
  \
  // \uc0\u12513 \u12540 \u12523 \u35373 \u23450 \
  EMAIL: \{\
    // \uc0\u36865 \u20449 \u32773 \u21517 \
    senderName: '\uc0\u26666 \u24335 \u20250 \u31038 \u12469 \u12531 \u12503 \u12523 ',\
    \
    // \uc0\u32626 \u21517 \
    signature: '\uc0\u12362 \u23458 \u27096 \u12469 \u12509 \u12540 \u12488 ',\
    \
    // \uc0\u36820 \u20449 \u26399 \u38480 \u65288 \u21942 \u26989 \u26085 \u65289 \
    replyDeadline: 2\
  \}\
\};}