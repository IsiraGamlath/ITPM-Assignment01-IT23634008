import { test, expect } from '@playwright/test';

const baseURL = 'https://www.swifttranslator.com/';

const testCases = [
  { id: 'P01', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා', type: 'pass' },
  { id: 'P02', input: 'mama gedhara gihin ammaa balanavaa', expected: 'මම ගෙදර ගිහින් අම්මා බලනවා', type: 'pass' },
  { id: 'P03', input: 'oya enavanam mama balaagena innavaa', expected: 'ඔයා එනවනම් මම බලාගෙන ඉන්නවා', type: 'pass' },

  { id: 'P04', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?', type: 'pass' },
  { id: 'P05', input: 'vahaama enna', expected: 'වහාම එන්න', type: 'pass' },
  { id: 'P06', input: 'mama ehema karanavaa', expected: 'මම එහෙම කරනවා', type: 'pass' },

  { id: 'P07', input: 'mama ehema karanne naehae', expected: 'මම එහෙම කරන්නේ නැහැ', type: 'pass' },
  { id: 'P08', input: 'aayuboovan!', expected: 'ආයුබෝවන්!', type: 'pass' },
  { id: 'P09', input: 'mata udhavvak karanna puluvandha?', expected: 'මට උදව්වක් කරන්න පුලුවන්ද?', type: 'pass' },

  { id: 'P10', input: 'hari, mama karannam', expected: 'හරි, මම කරන්නම්', type: 'pass' },
  { id: 'P11', input: 'karuNaakaralaa mata podi udhavvak karanna puluvandha?', expected: 'කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුලුවන්ද?', type: 'pass' },
  { id: 'P12', input: 'ehema karapan', expected: 'එහෙම කරපන්', type: 'pass' },

  { id: 'P13', input: 'mata nidhi mathayi', expected: 'මට නිදි මතයි', type: 'pass' },
  { id: 'P14', input: 'kaeema kanna yanavaa', expected: 'කෑම කන්න යනවා', type: 'pass' },
  { id: 'P15', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා', type: 'pass' },

  { id: 'P16', input: 'hari hari hoDHAyii', expected: 'හරි හරි හොඳයී', type: 'pass' },
  { id: 'P17', input: 'api kaeema kanavaa', expected: 'අපි කෑම කනවා', type: 'pass' },
  { id: 'P18', input: 'mama gedhara giyaa', expected: 'මම ගෙදර ගියා', type: 'pass' },

  { id: 'P19', input: 'mama heta enavaa', expected: 'මම හෙට එනවා', type: 'pass' },
  { id: 'P20', input: 'mama yanna hadhannee', expected: 'මම යන්න හදන්නේ', type: 'pass' },
  { id: 'P21', input: 'api yamu', expected: 'අපි යමු', type: 'pass' },

  { id: 'P22', input: 'whatsapp call ekak ganna mata', expected: 'whatsapp call එකක් ගන්න මට', type: 'pass' },
  { id: 'P23', input: 'heta api jaffna yamu', expected: 'හෙට අපි jaffna යමු', type: 'pass' },
  { id: 'P24', input: 'mata Rs.25000k illaganna puluvandha', expected: 'මට Rs.25000ක් ඉල්ලගන්න පුලුවන්ද', type: 'pass' },

  { id: 'F01', input: 'mamagedharayanavaa', expected: '', type: 'fail' },
  { id: 'F02', input: 'Thx', expected: '', type: 'fail' },
  { id: 'F03', input: 'gr8', expected: '', type: 'fail' },

  { id: 'F04', input: 'I want to go home.', expected: '', type: 'fail' },
  { id: 'F05', input: '!!!@@@###', expected: '', type: 'fail' },
  { id: 'F06', input: '12345', expected: '', type: 'fail' },

  { id: 'F07', input: 'mama $$$ yanavaa', expected: '', type: 'fail' },
  { id: 'F08', input: '', expected: '', type: 'fail' },
  { id: 'F09', input: 'asdfqwerzxc', expected: '', type: 'fail' }
];

test.describe('Swift Translator Functional Tests', () => {

  for (const tc of testCases) {
    test(tc.id, async ({ page }) => {
      await page.goto(baseURL);
      const inputBox = page.locator('textarea'); 
      const outputBox = page.locator('div.w-full.h-80.flex-grow.whitespace-pre-wrap');
      await inputBox.fill(tc.input);

      if (tc.type === 'pass') {
        await expect(outputBox).not.toHaveText('', { timeout: 15000 });
      } else {
        await page.waitForTimeout(1500);
      }
      const actual = (await outputBox.textContent()).trim();
      if (tc.type === 'pass') {
        expect(actual).toBe(tc.expected);
      } else {
        expect(actual).toBe('');
      }
      console.log(`${tc.id} | Input: "${tc.input}" → Output: "${actual}"`);
    });
  }
});
