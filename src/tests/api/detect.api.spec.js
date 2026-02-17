import { test, expect } from '@playwright/test';
import { imageBase64 } from '../../data/images/imageBase64';

test.describe('[API] Regula Face SDK Web API', () => {
  test('Should return success response for valid image', async ({ request }) => {
    const payload = {
      processParam: {
        onlyCentralFace: true,
        scenario: 'QualityICAO',
        outputImageParams: {
          crop: {
            type: 0,
            size: [480, 640],
          },
        },
      },
      image: imageBase64,
    };

    const response = await request.post(`${process.env.BASE_URL}api/detect`, {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.code).toBe(0);
    expect(body.msg).toBe('FACER_OK');

    expect(body.results).toBeDefined();
    expect(body.results.detections.length).toBeGreaterThan(0);
    expect(body.results.scenario).toBe('QualityICAO');
  });
});
