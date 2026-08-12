const { test, expect } = require('@playwright/test');
const config = require('../utils/config');

test.describe('Contact API CRUD Flow', () => {

  test('Login -> Create -> Get -> Update -> Patch -> Delete', async ({ request }) => {

    let token;
    let contactId;

    await test.step('1. Login - Generate token', async () => {
      const response = await request.post('/users/login', {
        data: {
          email: config.email,
          password: config.password
        }
      });

      expect(response.status(), await response.text()).toBe(200);

      const contentType = response.headers()['content-type'] || '';
      expect(contentType).toContain('application/json');

      const body = await response.json();
      token = body.token;

      expect(token).toBeTruthy();
      console.log('Token generated successfully.');
    });

    await test.step('2. Create contact', async () => {
      const uniqueId = Math.random().toString(36).substring(2, 10);

      const payload = {
        firstName: 'Taterao',
        lastName: 'Gaikwad',
        birthdate: '1995-05-05',
        email: `taterao.${uniqueId}@gmail.com`,
        phone: '9876543210',
        street1: 'MG Road',
        street2: 'Near City Mall',
        city: 'Pune',
        stateProvince: 'Maharashtra',
        postalCode: '411001',
        country: 'India'
      };

      const response = await request.post('/contacts', {
        headers: {
          Authorization: `Bearer ${token}`
        },
        data: payload
      });

      expect(response.status(), await response.text()).toBe(201);

      const body = await response.json();
      expect(body._id).toBeTruthy();
      expect(body.firstName).toBe('Taterao');

      contactId = body._id;

      console.log(`Created Contact ID: ${contactId}`);
    });

    await test.step('3. Get contact by ID', async () => {
      const response = await request.get(`/contacts/${contactId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      expect(response.status(), await response.text()).toBe(200);

      const body = await response.json();
      expect(body._id).toBe(contactId);

      console.log(JSON.stringify(body, null, 2));
    });

    await test.step('4. Update contact - PUT', async () => {
      const uniqueId = Math.random().toString(36).substring(2, 10);

      const payload = {
        firstName: 'Suraj',
        lastName: 'Gaikwad',
        birthdate: '1995-05-05',
        email: `taterao.${uniqueId}@gmail.com`,
        phone: '9999999999',
        street1: 'MG Road',
        street2: 'Near City Mall',
        city: 'Mumbai',
        stateProvince: 'Maharashtra',
        postalCode: '411001',
        country: 'India'
      };

      const response = await request.put(`/contacts/${contactId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        data: payload
      });

      expect(response.status(), await response.text()).toBe(200);

      const body = await response.json();
      expect(body.firstName).toBe('Suraj');
      expect(body.city).toBe('Mumbai');
      expect(body.phone).toBe('9999999999');
    });

    await test.step('5. Patch contact - PATCH', async () => {
      const response = await request.patch(`/contacts/${contactId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        data: {
          firstName: 'Updated',
          phone: '8888888888'
        }
      });

      expect(response.status(), await response.text()).toBe(200);

      const body = await response.json();
      expect(body.firstName).toBe('Updated');
      expect(body.phone).toBe('8888888888');

      console.log(JSON.stringify(body, null, 2));
    });

    await test.step('6. Delete contact', async () => {
      const response = await request.delete(`/contacts/${contactId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      expect(response.status(), await response.text()).toBe(200);

      console.log(`Deleted Contact ID: ${contactId}`);
    });

  });
});