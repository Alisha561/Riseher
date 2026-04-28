const jwt = require('jsonwebtoken');

async function runTests() {
  const API_URL = 'http://localhost:5000';
  
  try {
    console.log('--- Starting E2E Tests ---');

    // 1. Register Standard User
    let res = await fetch(`${API_URL}/api/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email: `test${Date.now()}@test.com`, password: 'password123' })
    });
    const standardUser = await res.json();
    const standardToken = standardUser.token;
    console.log('Registered Standard User');

    // 2. Login Admin User
    res = await fetch(`${API_URL}/api/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@riseher.com', password: 'admin123' })
    });
    const adminUser = await res.json();
    console.log('Admin login response:', adminUser);
    const adminToken = adminUser.token;
    console.log('Logged in Admin User');

    // 3. Test RBAC on /api/sos GET
    res = await fetch(`${API_URL}/api/sos`, {
      headers: { 'Authorization': `Bearer ${standardToken}` }
    });
    if (res.status === 403) console.log('✅ RBAC check passed: Standard user blocked (403)');
    else throw new Error(`RBAC check failed: Expected 403, got ${res.status}`);

    res = await fetch(`${API_URL}/api/sos`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    if (res.status === 200) console.log('✅ RBAC check passed: Admin user allowed (200)');
    else throw new Error(`RBAC check failed: Expected 200, got ${res.status}`);

    // 4. Test Booking Race Condition
    // Find a mentor slot
    res = await fetch(`${API_URL}/api/mentor_slots/1`);
    const slots = await res.json();
    if (slots.length === 0) throw new Error('No slots available for mentor 1');
    const slotToBook = slots[0];

    // Book it once
    res = await fetch(`${API_URL}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${standardToken}` },
      body: JSON.stringify({ mentor_id: 1, slot_id: slotToBook.id, date: `${slotToBook.date} ${slotToBook.start_time}` })
    });
    if (res.status === 200) {
        console.log('✅ First booking succeeded (200)');
    } else {
        throw new Error(`Booking failed: ${res.status}`);
    }
    const apptData = await res.json();

    // Try to book it again (simulating race condition)
    res = await fetch(`${API_URL}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${standardToken}` },
      body: JSON.stringify({ mentor_id: 1, slot_id: slotToBook.id, date: `${slotToBook.date} ${slotToBook.start_time}` })
    });
    if (res.status === 409) console.log('✅ Race condition check passed: Second booking blocked (409)');
    else throw new Error(`Race condition check failed: Expected 409, got ${res.status}`);

    // 5. Test Cancellation un-books the slot
    res = await fetch(`${API_URL}/api/appointments/${apptData.appointment_id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${standardToken}` }
    });
    if (res.status === 200) console.log('✅ Cancellation succeeded');
    else throw new Error('Cancellation failed');

    // Verify slot is open again
    res = await fetch(`${API_URL}/api/mentor_slots/1`);
    const slotsAfter = await res.json();
    const isSlotAvailable = slotsAfter.some(s => s.id === slotToBook.id);
    if (isSlotAvailable) console.log('✅ Slot properly un-booked after cancellation');
    else throw new Error('Slot was not un-booked');

    console.log('--- All E2E Tests Passed Successfully ---');
    process.exit(0);

  } catch (err) {
    console.error('❌ Test Failed:', err.message);
    process.exit(1);
  }
}

runTests();
