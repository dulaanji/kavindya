import { test, expect } from '@playwright/test';

// Test data based on your friend's test cases
const testCases = [
  {
    id: 'Pos_Fun_001',
    name: 'Convert greeting with good afternoon',
    input: 'oyaata suba dhahavalak',
    expected: 'ඔයාට සුබ දහවලක්',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_002',
    name: 'Convert mixed Singlish-English complex request',
    input: 'machan , adha presentation ekee final slides tika google drive  ekata upload karalaa link eka share karanna puluvandha ? Please send link before 9 p.m. share  karanna kalin ee slides tika review karaganna oonee.Link eka email eken evanna baeri nam whatsapp eken dhaapan.',
    expected: 'මචන් , අද presentation එකේ final slides ටික google drive  එකට upload කරලා link එක share කරන්න පුලුවන්ද ? Please send link before 9 p.m. share  කරන්න කලින් ඒ slides ටික review කරගන්න ඕනේ.Link එක email එකෙන් එවන්න බැරි නම් whatsapp එකෙන් දාපන්.',
    lengthType: 'L',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_003',
    name: 'Convert preference statement',
    input: 'mama bath kanna kaemathiyi',
    expected: 'මම බත් කන්න කැමතියි',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_004',
    name: 'Convert compound future plan',
    input: 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.',
    expected: 'අපි කෑම කන්න යනවා සහ පස්සෙ චිත්‍රපටයකුත් බලනවා.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_005',
    name: 'Convert future plan with follow-up',
    input: 'mama heta gedhara yanavaa saha api passe kathaa karamu',
    expected: 'මම හෙට ගෙදර යනවා සහ අපි පස්සෙ කතා කරමු',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_006',
    name: 'Convert help request question',
    input: 'mata udhavvak karanna puLuvandha?',
    expected: 'මට උදව්වක් කරන්න පුළුවන්ද?',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_007',
    name: 'Convert urgent command',
    input: 'vahaama enna.',
    expected: 'වහාම එන්න.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_008',
    name: 'Convert agreement confirmation',
    input: 'mama ehema karanavaa.',
    expected: 'මම එහෙම කරනවා.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_009',
    name: 'Convert future arrival',
    input: 'api heta enavaa.',
    expected: 'අපි හෙට එනවා.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_010',
    name: 'Convert formal greeting ayubowan',
    input: 'aayuboovan!',
    expected: 'ආයුබෝවන්!',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_011',
    name: 'Convert good morning greeting',
    input: 'suba udhaeesanak!',
    expected: 'සුබ උදෑසනක්!',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_012',
    name: 'Convert address sharing command',
    input: 'magee lipinaya eyaata yavanna.',
    expected: 'මගේ ලිපිනය එයාට යවන්න.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_013',
    name: 'Convert polite location request Galle',
    input: 'karuNaakaralaa mata gaalla bus thiyana thaena pennanna puluvandha',
    expected: 'කරුණාකරලා මට ගාල්ල bus තියන තැන පෙන්නන්න පුලුවන්ද',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_014',
    name: 'Convert Skype meeting statement',
    input: 'Skype ekee meeting ekak thiyenavaa',
    expected: 'Skype එකේ meeting එකක් තියෙනවා',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_015',
    name: 'Convert WhatsApp message command',
    input: 'WhatsApp message ekak dhaanna.',
    expected: 'WhatsApp message එකක් දාන්න.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_016',
    name: 'Convert quantity with units',
    input: '5 kg bath ganna.',
    expected: '5 kg බත් ගන්න.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_017',
    name: 'Convert date with Christmas',
    input: '25/12/2025 thamaa Christmas.',
    expected: '25/12/2025 තමා Christmas.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_018',
    name: 'Convert repeated confirmation',
    input: 'hari hari hodhatama theerunaa',
    expected: 'හරි හරි හොදටම තේරුනා',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_019',
    name: 'Convert formal news about road damage',
    input: 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara…',
    expected: 'දිට්වා සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව ඇති අතර…',
    lengthType: 'M',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_020',
    name: 'Convert call reminder command',
    input: 'gihin mata call ekak aniwarenma dhenna',
    expected: 'ගිහින් මට call එකක් අනිවාරෙන්ම දෙන්න',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_021',
    name: 'Convert personal need to stay',
    input: 'mata oona poddak inna.',
    expected: 'මට ඕන පොඩ්ඩක් ඉන්න.',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_022',
    name: 'Convert email sending command',
    input: 'Email ekak yavanna',
    expected: 'Email එකක් යවන්න',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_023',
    name: 'Convert bread eating need',
    input: 'mata paan kanna oonee',
    expected: 'මට පාන් කන්න ඕනේ',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Pos_Fun_024',
    name: 'Convert casual interjection with dots',
    input: 'eeyi, ooka dhipan..',
    expected: 'ඒයි, ඕක දිපන්..',
    lengthType: 'S',
    status: 'Pass'
  },
  {
    id: 'Neg_Fun_001',
    name: 'Mixed case school question',
    input: 'OyA SkOoL yAnAwAdA',
    expected: 'ඔයා school යනවාද?',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_002',
    name: 'All caps first time statement',
    input: 'MAMA 1ST TIME GIYE',
    expected: 'මම 1st time ගියේ',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_003',
    name: 'All caps days statement',
    input: 'API 3 DAYS HITIYA UNI',
    expected: 'අපි 3 days හිටියා uni',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_004',
    name: 'Mixed case roti need',
    input: 'MaTa RoTI oOnA',
    expected: 'මට roti ඕන',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_005',
    name: 'Mixed case car statement',
    input: 'ApI CaR eKa GaTtA',
    expected: 'අපි car එක ගත්තා',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_006',
    name: 'Mixed case floor question',
    input: 'OYA 3RD FLOOR EKE INN?',
    expected: 'ඔයා 3rd floor එකේ ඉන්න?',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_007',
    name: 'Mixed case shop question',
    input: 'OyA kAdE gIyAdA?',
    expected: 'ඔයා කඩේ ගියද?',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_008',
    name: 'Mixed case coffee statement',
    input: 'ApI cOfFeE bOnNa hItIyA',
    expected: 'අපි coffee බොන්න හිටියා',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_009',
    name: 'Extreme abbreviation phone charge',
    input: 'oy phn EKA charg krlad?',
    expected: 'ඔයා phone එක charge කරලද?',
    lengthType: 'S',
    status: 'Fail'
  },
  {
    id: 'Neg_Fun_010',
    name: 'Extreme abbreviation food question',
    input: 'oy kema gtt?',
    expected: 'ඔයා කෑම ගත්තද?',
    lengthType: 'S',
    status: 'Fail'
  }
];

test.describe('Singlish to Sinhala Converter Tests', () => {
  
  testCases.forEach((testCase) => {
    test(`${testCase.id} - ${testCase.name}`, async ({ page }) => {
      
      const APP_URL = 'https://www.swifttranslator.com/';
      const INPUT_SELECTOR = 'textarea[placeholder="Input Your Singlish Text Here."]';
      const OUTPUT_SELECTOR = 'div.bg-slate-50.whitespace-pre-wrap';
      
      // Set longer timeout for this test
      test.setTimeout(60000);
      
      // Navigate to application
      await page.goto(APP_URL, { waitUntil: 'networkidle', timeout: 30000 });
      
      // Wait for page to be fully loaded
      await page.waitForLoadState('domcontentloaded');
      
      // Wait for input field to be visible
      await page.waitForSelector(INPUT_SELECTOR, { state: 'visible', timeout: 10000 });
      
      // Clear input field
      await page.fill(INPUT_SELECTOR, '');
      await page.waitForTimeout(500);
      
      // Type the input
      await page.fill(INPUT_SELECTOR, testCase.input);
      
      // Wait for real-time conversion with longer timeout for L-type tests
      const waitTime = testCase.lengthType === 'L' ? 6000 : 3500;
      await page.waitForTimeout(waitTime);
      
      // Get actual output with retry logic
      let actualOutput = '';
      let retries = 3;
      while (retries > 0) {
        try {
          actualOutput = await page.textContent(OUTPUT_SELECTOR, { timeout: 5000 }) || '';
          if (actualOutput.trim()) {
            break;
          }
        } catch (error) {
          console.error(`Retry ${4 - retries} failed to get output for ${testCase.id}`);
          retries--;
          if (retries > 0) {
            await page.waitForTimeout(1000);
          }
        }
      }
      
      // Log results
      console.log(`\n${'='.repeat(70)}`);
      console.log(`${testCase.id}: ${testCase.name}`);
      console.log(`${'='.repeat(70)}`);
      console.log(`Input: ${testCase.input.substring(0, 80)}${testCase.input.length > 80 ? '...' : ''}`);
      console.log(`Expected: ${testCase.expected.substring(0, 80)}${testCase.expected.length > 80 ? '...' : ''}`);
      console.log(`Actual: ${actualOutput.trim().substring(0, 80)}${actualOutput.trim().length > 80 ? '...' : ''}`);
      console.log(`Expected Status: ${testCase.status}`);
      console.log(`Match: ${actualOutput?.trim() === testCase.expected ? '✅ YES' : '❌ NO'}`);
      console.log(`${'='.repeat(70)}\n`);
      
      // Assertion
      if (testCase.status === 'Pass') {
        expect(actualOutput?.trim()).toBe(testCase.expected);
      } else {
        // For negative tests, we expect it NOT to match
        expect(actualOutput?.trim()).not.toBe(testCase.expected);
      }
    });
  });
});