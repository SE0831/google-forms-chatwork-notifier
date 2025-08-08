{\rtf1\ansi\ansicpg932\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // ====================================\
// \uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u12501 \u12457 \u12540 \u12512 \u33258 \u21205 \u36890 \u30693 \u12471 \u12473 \u12486 \u12512 \
// ====================================\
\
// \uc0\u35373 \u23450 \u38917 \u30446 \u12399 \u29872 \u22659 \u22793 \u25968 \u12392 \u12375 \u12390 \u21029 \u31649 \u29702 \u12434 \u25512 \u22888 \
const CONFIG = \{\
  // ChatWork\uc0\u35373 \u23450 \
  CHATWORK_API_TOKEN: 'YOUR_CHATWORK_API_TOKEN', // \uc0\u35201 \u22793 \u26356 \
  CHATWORK_ROOM_ID: 'YOUR_ROOM_ID', // \uc0\u35201 \u22793 \u26356 \
  \
  // \uc0\u36890 \u30693 \u35373 \u23450 \
  NOTIFICATION: \{\
    urgentKeywords: ['\uc0\u32202 \u24613 ', '\u33267 \u24613 ', '\u20572 \u27490 ', '\u21205 \u12363 \u12394 \u12356 ', '\u12456 \u12521 \u12540 ', '\u19981 \u20855 \u21512 '],\
    businessKeywords: ['\uc0\u35211 \u31309 ', '\u23566 \u20837 ', '\u36092 \u20837 ', '\u22865 \u32004 '],\
    mentionUserId: '' // \uc0\u24517 \u35201 \u12395 \u24540 \u12376 \u12390 \u35373 \u23450 \
  \},\
  \
  // \uc0\u12473 \u12503 \u12524 \u12483 \u12489 \u12471 \u12540 \u12488 \u35373 \u23450 \
  SPREADSHEET: \{\
    spreadsheetId: '', // \uc0\u24517 \u35201 \u12395 \u24540 \u12376 \u12390 \u35373 \u23450 \
    sheetName: '\uc0\u21839 \u12356 \u21512 \u12431 \u12379 \u19968 \u35239 '\
  \}\
\};\
\
/**\
 * \uc0\u12501 \u12457 \u12540 \u12512 \u36865 \u20449 \u26178 \u12398 \u12488 \u12522 \u12460 \u12540 \u38306 \u25968 \
 * @param \{Object\} e - \uc0\u12501 \u12457 \u12540 \u12512 \u36865 \u20449 \u12452 \u12505 \u12531 \u12488 \
 */\
function onFormSubmit(e) \{\
  try \{\
    const formResponse = e.response;\
    const itemResponses = formResponse.getItemResponses();\
    \
    const data = parseFormResponses(itemResponses);\
    const inquiryId = generateInquiryId();\
    const priority = checkPriority(data['\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 '] || '');\
    \
    sendToChatWork(data, inquiryId, priority);\
    \
    if (CONFIG.SPREADSHEET.spreadsheetId) \{\
      saveToSpreadsheet(data, inquiryId, priority);\
    \}\
    \
    if (data['\uc0\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 ']) \{\
      sendAutoReplyEmail(data['\uc0\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 '], data['\u12362 \u21517 \u21069 '], inquiryId);\
    \}\
    \
  \} catch (error) \{\
    console.error('\uc0\u12456 \u12521 \u12540 \u12364 \u30330 \u29983 \u12375 \u12414 \u12375 \u12383 :', error);\
    sendErrorNotification(error);\
  \}\
\}\
\
/**\
 * \uc0\u12501 \u12457 \u12540 \u12512 \u22238 \u31572 \u12434 \u35299 \u26512 \
 * @param \{Array\} itemResponses - \uc0\u12501 \u12457 \u12540 \u12512 \u12398 \u22238 \u31572 \u37197 \u21015 \
 * @returns \{Object\} \uc0\u12497 \u12540 \u12473 \u12373 \u12428 \u12383 \u12487 \u12540 \u12479 \
 */\
function parseFormResponses(itemResponses) \{\
  const data = \{\};\
  \
  itemResponses.forEach(itemResponse => \{\
    const question = itemResponse.getItem().getTitle();\
    const answer = itemResponse.getResponse();\
    data[question] = answer;\
  \});\
  \
  data['\uc0\u21463 \u20449 \u26085 \u26178 '] = new Date().toLocaleString('ja-JP', \{timeZone: 'Asia/Tokyo'\});\
  \
  return data;\
\}\
\
/**\
 * \uc0\u21463 \u20184 \u30058 \u21495 \u12434 \u29983 \u25104 \
 * @returns \{string\} \uc0\u21463 \u20184 \u30058 \u21495 \
 */\
function generateInquiryId() \{\
  const now = new Date();\
  const year = now.getFullYear();\
  const month = String(now.getMonth() + 1).padStart(2, '0');\
  const day = String(now.getDate()).padStart(2, '0');\
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');\
  \
  return `INQ-$\{year\}$\{month\}$\{day\}-$\{random\}`;\
\}\
\
/**\
 * \uc0\u20778 \u20808 \u24230 \u12434 \u21028 \u23450 \
 * @param \{string\} content - \uc0\u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 \
 * @returns \{string\} \uc0\u20778 \u20808 \u24230 \u65288 URGENT/HIGH/NORMAL\u65289 \
 */\
function checkPriority(content) \{\
  const lowerContent = content.toLowerCase();\
  \
  for (const keyword of CONFIG.NOTIFICATION.urgentKeywords) \{\
    if (content.includes(keyword)) \{\
      return 'URGENT';\
    \}\
  \}\
  \
  for (const keyword of CONFIG.NOTIFICATION.businessKeywords) \{\
    if (content.includes(keyword)) \{\
      return 'HIGH';\
    \}\
  \}\
  \
  return 'NORMAL';\
\}\
\
/**\
 * ChatWork\uc0\u12395 \u36890 \u30693 \u12434 \u36865 \u20449 \
 * @param \{Object\} data - \uc0\u12501 \u12457 \u12540 \u12512 \u12487 \u12540 \u12479 \
 * @param \{string\} inquiryId - \uc0\u21463 \u20184 \u30058 \u21495 \
 * @param \{string\} priority - \uc0\u20778 \u20808 \u24230 \
 */\
function sendToChatWork(data, inquiryId, priority) \{\
  let priorityTag = '';\
  let priorityIcon = '';\
  \
  switch(priority) \{\
    case 'URGENT':\
      priorityTag = '[\uc0\u32202 \u24613 ]';\
      priorityIcon = '\uc0\u55357 \u57000 ';\
      break;\
    case 'HIGH':\
      priorityTag = '[\uc0\u37325 \u35201 ]';\
      priorityIcon = '\uc0\u9888 \u65039 ';\
      break;\
    default:\
      priorityTag = '';\
      priorityIcon = '\uc0\u55357 \u56553 ';\
  \}\
  \
  let message = CONFIG.NOTIFICATION.mentionUserId ? CONFIG.NOTIFICATION.mentionUserId + '\\n' : '';\
  message += `[info][title]$\{priorityIcon\} $\{priorityTag\} \uc0\u26032 \u35215 \u12362 \u21839 \u12356 \u21512 \u12431 \u12379  #$\{inquiryId\}[/title]`;\
  message += '\uc0\u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \\n';\
  message += `\uc0\u21463 \u20184 \u30058 \u21495 : $\{inquiryId\}\\n`;\
  message += `\uc0\u21463 \u20449 \u26085 \u26178 : $\{data['\u21463 \u20449 \u26085 \u26178 ']\}\\n`;\
  message += `\uc0\u20778 \u20808 \u24230 : $\{priority\}\\n`;\
  message += '\uc0\u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \\n\\n';\
  \
  message += `\uc0\u9632  \u12362 \u21517 \u21069 \\n$\{data['\u12362 \u21517 \u21069 '] || '\u26410 \u35352 \u20837 '\}\\n\\n`;\
  message += `\uc0\u9632  \u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 \\n$\{data['\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 '] || '\u26410 \u35352 \u20837 '\}\\n\\n`;\
  message += `\uc0\u9632  \u20250 \u31038 \u21517 \\n$\{data['\u20250 \u31038 \u21517 '] || '\u26410 \u35352 \u20837 '\}\\n\\n`;\
  message += `\uc0\u9632  \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u31278 \u21029 \\n$\{data['\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u31278 \u21029 '] || '\u26410 \u35352 \u20837 '\}\\n\\n`;\
  message += `\uc0\u9632  \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 \\n$\{data['\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 '] || '\u26410 \u35352 \u20837 '\}\\n`;\
  message += '[/info]';\
  \
  const url = `https://api.chatwork.com/v2/rooms/$\{CONFIG.CHATWORK_ROOM_ID\}/messages`;\
  \
  const options = \{\
    'method': 'post',\
    'headers': \{\
      'X-ChatWorkToken': CONFIG.CHATWORK_API_TOKEN,\
      'Content-Type': 'application/x-www-form-urlencoded'\
    \},\
    'payload': \{\
      'body': message\
    \},\
    'muteHttpExceptions': true\
  \};\
  \
  try \{\
    const response = UrlFetchApp.fetch(url, options);\
    console.log('ChatWork\uc0\u36890 \u30693 \u36865 \u20449 \u25104 \u21151 :', response.getContentText());\
  \} catch (error) \{\
    console.error('ChatWork\uc0\u36890 \u30693 \u36865 \u20449 \u22833 \u25943 :', error);\
    throw error;\
  \}\
\}\
\
/**\
 * \uc0\u12473 \u12503 \u12524 \u12483 \u12489 \u12471 \u12540 \u12488 \u12395 \u35352 \u37682 \
 * @param \{Object\} data - \uc0\u12501 \u12457 \u12540 \u12512 \u12487 \u12540 \u12479 \
 * @param \{string\} inquiryId - \uc0\u21463 \u20184 \u30058 \u21495 \
 * @param \{string\} priority - \uc0\u20778 \u20808 \u24230 \
 */\
function saveToSpreadsheet(data, inquiryId, priority) \{\
  try \{\
    const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET.spreadsheetId);\
    let sheet = spreadsheet.getSheetByName(CONFIG.SPREADSHEET.sheetName);\
    \
    if (!sheet) \{\
      sheet = spreadsheet.insertSheet(CONFIG.SPREADSHEET.sheetName);\
      const headers = [\
        '\uc0\u21463 \u20184 \u30058 \u21495 ',\
        '\uc0\u21463 \u20449 \u26085 \u26178 ',\
        '\uc0\u20778 \u20808 \u24230 ',\
        '\uc0\u12362 \u21517 \u21069 ',\
        '\uc0\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 ',\
        '\uc0\u20250 \u31038 \u21517 ',\
        '\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u31278 \u21029 ',\
        '\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 ',\
        '\uc0\u12473 \u12486 \u12540 \u12479 \u12473 ',\
        '\uc0\u25285 \u24403 \u32773 ',\
        '\uc0\u23550 \u24540 \u23436 \u20102 \u26085 '\
      ];\
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);\
      sheet.getRange(1, 1, 1, headers.length).setBackground('#4a86e8').setFontColor('#ffffff').setFontWeight('bold');\
    \}\
    \
    const rowData = [\
      inquiryId,\
      data['\uc0\u21463 \u20449 \u26085 \u26178 '],\
      priority,\
      data['\uc0\u12362 \u21517 \u21069 '] || '',\
      data['\uc0\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 '] || '',\
      data['\uc0\u20250 \u31038 \u21517 '] || '',\
      data['\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u31278 \u21029 '] || '',\
      data['\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 '] || '',\
      '\uc0\u26410 \u23550 \u24540 ',\
      '',\
      ''\
    ];\
    \
    sheet.appendRow(rowData);\
    \
    const lastRow = sheet.getLastRow();\
    if (priority === 'URGENT') \{\
      sheet.getRange(lastRow, 1, 1, sheet.getLastColumn()).setBackground('#ffe6e6');\
    \} else if (priority === 'HIGH') \{\
      sheet.getRange(lastRow, 1, 1, sheet.getLastColumn()).setBackground('#fff4e6');\
    \}\
    \
  \} catch (error) \{\
    console.error('\uc0\u12473 \u12503 \u12524 \u12483 \u12489 \u12471 \u12540 \u12488 \u35352 \u37682 \u22833 \u25943 :', error);\
  \}\
\}\
\
/**\
 * \uc0\u33258 \u21205 \u36820 \u20449 \u12513 \u12540 \u12523 \u12434 \u36865 \u20449 \
 * @param \{string\} email - \uc0\u36865 \u20449 \u20808 \u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 \
 * @param \{string\} name - \uc0\u12362 \u21517 \u21069 \
 * @param \{string\} inquiryId - \uc0\u21463 \u20184 \u30058 \u21495 \
 */\
function sendAutoReplyEmail(email, name, inquiryId) \{\
  try \{\
    const subject = `\uc0\u12304 \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u21463 \u20184 \u23436 \u20102 \u12305 \u21463 \u20184 \u30058 \u21495 : $\{inquiryId\}`;\
    \
    const body = `\
$\{name\} \uc0\u27096 \
\
\uc0\u12371 \u12398 \u24230 \u12399 \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u12356 \u12383 \u12384 \u12365 \u12289 \u35488 \u12395 \u12354 \u12426 \u12364 \u12392 \u12358 \u12372 \u12374 \u12356 \u12414 \u12377 \u12290 \
\uc0\u20197 \u19979 \u12398 \u20869 \u23481 \u12391 \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u12434 \u21463 \u12369 \u20184 \u12369 \u12414 \u12375 \u12383 \u12290 \
\
\uc0\u12304 \u21463 \u20184 \u30058 \u21495 \u12305 $\{inquiryId\}\
\uc0\u12304 \u21463 \u20184 \u26085 \u26178 \u12305 $\{new Date().toLocaleString('ja-JP', \{timeZone: 'Asia/Tokyo'\})\}\
\
\uc0\u25285 \u24403 \u32773 \u12424 \u12426 2\u21942 \u26989 \u26085 \u20197 \u20869 \u12395 \u12372 \u36899 \u32097 \u12373 \u12379 \u12390 \u12356 \u12383 \u12384 \u12365 \u12414 \u12377 \u12290 \
\uc0\u20170 \u12375 \u12400 \u12425 \u12367 \u12362 \u24453 \u12385 \u12367 \u12384 \u12373 \u12356 \u12414 \u12379 \u12290 \
\
\uc0\u8251 \u12371 \u12398 \u12513 \u12540 \u12523 \u12399 \u33258 \u21205 \u36865 \u20449 \u12373 \u12428 \u12390 \u12356 \u12414 \u12377 \u12290 \
\uc0\u8251 \u12371 \u12398 \u12513 \u12540 \u12523 \u12395 \u36820 \u20449 \u12356 \u12383 \u12384 \u12356 \u12390 \u12418 \u30906 \u35469 \u12391 \u12365 \u12414 \u12379 \u12435 \u12398 \u12391 \u12372 \u20102 \u25215 \u12367 \u12384 \u12373 \u12356 \u12290 \
\
\uc0\u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \
\uc0\u26666 \u24335 \u20250 \u31038 \u12469 \u12531 \u12503 \u12523 \
\uc0\u12362 \u23458 \u27096 \u12469 \u12509 \u12540 \u12488 \
\uc0\u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \u9473 \
    `;\
    \
    GmailApp.sendEmail(email, subject, body);\
    console.log('\uc0\u33258 \u21205 \u36820 \u20449 \u12513 \u12540 \u12523 \u36865 \u20449 \u25104 \u21151 :', email);\
    \
  \} catch (error) \{\
    console.error('\uc0\u33258 \u21205 \u36820 \u20449 \u12513 \u12540 \u12523 \u36865 \u20449 \u22833 \u25943 :', error);\
  \}\
\}\
\
/**\
 * \uc0\u12456 \u12521 \u12540 \u36890 \u30693 \
 * @param \{Error\} error - \uc0\u12456 \u12521 \u12540 \u12458 \u12502 \u12472 \u12455 \u12463 \u12488 \
 */\
function sendErrorNotification(error) \{\
  try \{\
    const message = `[info][title]\uc0\u9888 \u65039  \u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u12501 \u12457 \u12540 \u12512 \u12391 \u12456 \u12521 \u12540 \u12364 \u30330 \u29983 [/title]\
\uc0\u12456 \u12521 \u12540 \u20869 \u23481 : $\{error.toString()\}\
\uc0\u26178 \u21051 : $\{new Date().toLocaleString('ja-JP', \{timeZone: 'Asia/Tokyo'\})\}\
[/info]`;\
    \
    const url = `https://api.chatwork.com/v2/rooms/$\{CONFIG.CHATWORK_ROOM_ID\}/messages`;\
    \
    const options = \{\
      'method': 'post',\
      'headers': \{\
        'X-ChatWorkToken': CONFIG.CHATWORK_API_TOKEN,\
        'Content-Type': 'application/x-www-form-urlencoded'\
      \},\
      'payload': \{\
        'body': message\
      \},\
      'muteHttpExceptions': true\
    \};\
    \
    UrlFetchApp.fetch(url, options);\
  \} catch (e) \{\
    console.error('\uc0\u12456 \u12521 \u12540 \u36890 \u30693 \u12398 \u36865 \u20449 \u12418 \u22833 \u25943 :', e);\
  \}\
\}\
\
/**\
 * \uc0\u12486 \u12473 \u12488 \u36865 \u20449 \u29992 \u38306 \u25968 \
 */\
function testNotification() \{\
  const testData = \{\
    '\uc0\u12362 \u21517 \u21069 ': '\u12486 \u12473 \u12488 \u22826 \u37070 ',\
    '\uc0\u12513 \u12540 \u12523 \u12450 \u12489 \u12524 \u12473 ': 'test@example.com',\
    '\uc0\u20250 \u31038 \u21517 ': '\u12486 \u12473 \u12488 \u26666 \u24335 \u20250 \u31038 ',\
    '\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u31278 \u21029 ': '\u12469 \u12540 \u12499 \u12473 \u12395 \u12388 \u12356 \u12390 ',\
    '\uc0\u12362 \u21839 \u12356 \u21512 \u12431 \u12379 \u20869 \u23481 ': '\u12371 \u12428 \u12399 \u12486 \u12473 \u12488 \u36865 \u20449 \u12391 \u12377 \u12290 ',\
    '\uc0\u21463 \u20449 \u26085 \u26178 ': new Date().toLocaleString('ja-JP', \{timeZone: 'Asia/Tokyo'\})\
  \};\
  \
  const inquiryId = generateInquiryId();\
  const priority = 'NORMAL';\
  \
  sendToChatWork(testData, inquiryId, priority);\
  \
  console.log('\uc0\u12486 \u12473 \u12488 \u36890 \u30693 \u12434 \u36865 \u20449 \u12375 \u12414 \u12375 \u12383 ');\
\}}
