<script>
  import { roleDefinitions, defaultEmployeeEmails, hasAccess } from './lib/access';

  let role = 'customer';
  let employeeEmails = [...defaultEmployeeEmails];
  let selectedAction = 'view_catalog';
  let notice = '';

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

    employeeEmails = [...employeeEmails, email];
    notice = `Added ${email} to the employee access list.`;
    event.currentTarget.reset();
  }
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
        <button type="submit">Add</button>
      </form>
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
</style>
