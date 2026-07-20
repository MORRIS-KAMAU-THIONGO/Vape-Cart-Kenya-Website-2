<script>
  import { roleDefinitions, hasAccess, getStoredUser, saveUserSession, clearUserSession, getRoleCapabilities, getStoredEmployeeEmails, saveEmployeeEmails, clearEmployeeEmails } from './lib/access';

  const catalogItems = [
    { name: 'Midnight Mint', price: 'KSh 1,800', note: 'Cool mint pod with smooth draw.' },
    { name: 'Citrus Burst', price: 'KSh 2,100', note: 'Bright citrus flavor for daytime use.' },
    { name: 'Classic Tobacco', price: 'KSh 1,600', note: 'Balanced profile for loyal regulars.' },
  ];

  let role = 'customer';
  let employeeEmails = getStoredEmployeeEmails();
  let selectedAction = 'view_catalog';
  let notice = '';
  let userEmail = '';
  let signedInUser = getStoredUser();

  function applyStoredSession() {
    const storedUser = getStoredUser();
    if (storedUser) {
      role = storedUser.role;
      userEmail = storedUser.email || '';
      notice = `${roleDefinitions[storedUser.role].label} session restored.`;
    }
  }

  function setRole(nextRole) {
    role = nextRole;
    notice = `${roleDefinitions[nextRole].label} mode selected.`;
  }

  function handleEmployeeEmailSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email')?.toString().trim();
    if (!email) {
      notice = 'Please enter an email address.';
      return;
    }

    if (employeeEmails.includes(email)) {
      notice = `${email} is already in the employee access list.`;
      return;
    }

    const nextEmails = [...employeeEmails, email];
    employeeEmails = saveEmployeeEmails(nextEmails) ?? nextEmails;
    notice = `Added ${email} to the employee access list.`;
    event.currentTarget.reset();
  }

  function handleResetEmployeeEmails() {
    employeeEmails = saveEmployeeEmails([]) ?? [];
    notice = 'Employee access list reset to defaults.';
  }

  function handleSignIn(event) {
    event.preventDefault();
    const nextRole = role === 'customer' ? 'customer' : role;
    const email = userEmail.trim();

    if (!email) {
      notice = 'Please enter an email address before signing in.';
      return;
    }

    const persistedUser = saveUserSession({ role: nextRole, email });
    signedInUser = persistedUser;
    notice = `Signed in as ${email} with ${roleDefinitions[nextRole].label} access.`;
  }

  function handleSignOut() {
    clearUserSession();
    signedInUser = null;
    role = 'customer';
    notice = 'Signed out. Demo access reset to customer.';
  }

  applyStoredSession();
</script>

<svelte:head>
  <title>Vape Cart Kenya</title>
</svelte:head>

<main>
  <section class="hero">
    <p class="eyebrow">Svelte starter</p>
    <h1>Vape Cart Kenya</h1>
    <p class="subtext">A role-based storefront prototype with admin, employee, and customer views.</p>
  </section>

  <section class="controls">
    <div class="role-switcher">
      <h2>Switch role</h2>
      {#each Object.entries(roleDefinitions) as [key, definition]}
        <button class:active={role === key} on:click={() => setRole(key)}>{definition.label}</button>
      {/each}
    </div>

    <div class="panel">
      <h2>Current role</h2>
      <p><strong>{roleDefinitions[role].label}</strong>: {roleDefinitions[role].summary}</p>
      <p>{notice || 'Choose a role to begin.'}</p>
      <ul class="capability-list">
        {#each getRoleCapabilities(role) as capability}
          <li>{capability}</li>
        {/each}
      </ul>
      <form class="auth-form" on:submit={handleSignIn}>
        <label>
          Email
          <input bind:value={userEmail} type="email" name="email" placeholder="name@example.com" />
        </label>
        <div class="auth-actions">
          <button type="submit">Sign in</button>
          <button type="button" on:click={handleSignOut}>Sign out</button>
        </div>
      </form>
      {#if signedInUser}
        <p class="session-pill">Signed in as {signedInUser.email}</p>
      {/if}
    </div>
  </section>

  <section class="grid">
    <div class="panel">
      <h2>Access check</h2>
      <label>
        Action
        <select bind:value={selectedAction}>
          <option value="view_catalog">View catalog</option>
          <option value="view_orders">View orders</option>
          <option value="manage_employees">Manage employees</option>
        </select>
      </label>
      <p>Allowed: <strong>{hasAccess(role, selectedAction) ? 'Yes' : 'No'}</strong></p>
    </div>

    <div class="panel">
      <h2>Employee access list</h2>
      <ul>
        {#each employeeEmails as email}
          <li>{email}</li>
        {/each}
      </ul>
      <form on:submit={handleEmployeeEmailSubmit}>
        <input type="email" name="email" placeholder="Add employee email" />
        <div class="auth-actions">
          <button type="submit">Add</button>
          <button type="button" on:click={handleResetEmployeeEmails}>Reset</button>
        </div>
      </form>
    </div>
  </section>

  <section class="panel catalog-panel">
    <h2>Catalog preview</h2>
    <div class="catalog-grid">
      {#each catalogItems as item}
        <article class="catalog-card">
          <h3>{item.name}</h3>
          <p>{item.note}</p>
          <strong>{item.price}</strong>
        </article>
      {/each}
    </div>
  </section>
</main>

<style>
  :global(body) {
    font-family: Arial, sans-serif;
    margin: 0;
    background: #f5f7fb;
    color: #14213d;
  }

  main {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
  }

  .hero {
    background: linear-gradient(135deg, #14213d, #2a5d9f);
    color: white;
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 1.5rem;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.2em;
    font-size: 0.8rem;
    opacity: 0.9;
  }

  .controls, .grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    margin-bottom: 1rem;
  }

  .panel, .role-switcher {
    background: white;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  }

  button {
    margin-right: 0.5rem;
    margin-bottom: 0.5rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid #c9d4e5;
    border-radius: 8px;
    background: #fff;
    cursor: pointer;
  }

  button.active {
    background: #14213d;
    color: white;
  }

  input, select {
    width: 100%;
    padding: 0.7rem;
    margin-top: 0.4rem;
    margin-bottom: 0.8rem;
    border: 1px solid #c9d4e5;
    border-radius: 8px;
  }

  .auth-form {
    margin-top: 1rem;
  }

  .auth-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .session-pill {
    margin-top: 0.75rem;
    display: inline-block;
    padding: 0.35rem 0.6rem;
    border-radius: 999px;
    background: #e8f2ff;
    color: #24589d;
    font-size: 0.95rem;
  }

  .capability-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0;
    margin: 0.75rem 0 0;
    list-style: none;
  }

  .capability-list li {
    padding: 0.35rem 0.6rem;
    border-radius: 999px;
    background: #f2f7ff;
    color: #234878;
    font-size: 0.9rem;
  }

  .catalog-panel {
    margin-top: 1rem;
  }

  .catalog-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .catalog-card {
    border: 1px solid #e4ebf6;
    border-radius: 12px;
    padding: 1rem;
    background: #fbfdff;
  }

  .catalog-card h3 {
    margin-top: 0;
    margin-bottom: 0.4rem;
  }
</style>
