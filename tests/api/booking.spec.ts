import { expect, test } from "@playwright/test";

const API_BASE_URL =
  process.env.API_BASE_URL ?? "https://restful-booker.herokuapp.com";

const booking = {
  firstname: "Ada",
  lastname: "Lovelace",
  totalprice: 111,
  depositpaid: true,
  bookingdates: {
    checkin: "2026-12-20",
    checkout: "2026-12-24",
  },
  additionalneeds: "Breakfast",
};

test("booking lifecycle: authorize, create, update, delete, verify missing", async ({
  request,
}) => {
  const authResponse = await request.post(`${API_BASE_URL}/auth`, {
    data: { username: "admin", password: "password123" },
  });
  expect(authResponse.status()).toBe(200);
  const auth = (await authResponse.json()) as { token: string };
  expect(auth.token).toBeTruthy();

  const createResponse = await request.post(`${API_BASE_URL}/booking`, {
    data: booking,
  });
  expect(createResponse.status()).toBe(200);
  const created = (await createResponse.json()) as {
    bookingid: number;
    booking: typeof booking;
  };
  expect(created.booking).toEqual(booking);

  const updateResponse = await request.put(
    `${API_BASE_URL}/booking/${created.bookingid}`,
    {
      headers: { Cookie: `token=${auth.token}` },
      data: { ...booking, totalprice: 222, additionalneeds: "Dinner" },
    },
  );
  expect(updateResponse.status()).toBe(200);
  expect(await updateResponse.json()).toMatchObject({
    totalprice: 222,
    additionalneeds: "Dinner",
  });

  const deleteResponse = await request.delete(
    `${API_BASE_URL}/booking/${created.bookingid}`,
    { headers: { Cookie: `token=${auth.token}` } },
  );
  expect(deleteResponse.status()).toBe(201);

  const getResponse = await request.get(
    `${API_BASE_URL}/booking/${created.bookingid}`,
  );
  expect(getResponse.status()).toBe(404);
});

test("bad credentials are rejected", async ({ request }) => {
  const response = await request.post(`${API_BASE_URL}/auth`, {
    data: { username: "admin", password: "incorrect" },
  });

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ reason: "Bad credentials" });
});

test("booking without required fields is rejected", async ({ request }) => {
  const response = await request.post(`${API_BASE_URL}/booking`, {
    data: {
      lastname: "Lovelace",
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: "2026-12-20",
        checkout: "2026-12-24",
      },
    },
  });

  expect(response.status()).toBe(500);
});

test("updating a missing booking returns not found", async ({ request }) => {
  const authResponse = await request.post(`${API_BASE_URL}/auth`, {
    data: { username: "admin", password: "password123" },
  });
  const auth = (await authResponse.json()) as { token: string };

  const response = await request.put(`${API_BASE_URL}/booking/999999999`, {
    headers: { Cookie: `token=${auth.token}` },
    data: booking,
  });

  expect(response.status()).toBe(405);
});
