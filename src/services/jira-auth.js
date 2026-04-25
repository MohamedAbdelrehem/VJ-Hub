import { DEFAULT_JIRA_URL } from "../config.js";

function buildAuthHeaders(token) {
  return {
    Authorization: `Basic ${token}`,
    Accept: "application/json",
    "Content-Type": "application/json",
  };
}

export async function loginWithPassword({
  jiraUrl = DEFAULT_JIRA_URL,
  username,
  password,
}) {
  const basicToken = btoa(`${username}:${password}`);
  const response = await fetch(`${jiraUrl}/rest/api/2/myself`, {
    method: "GET",
    headers: buildAuthHeaders(basicToken),
  });

  if (!response.ok) {
    throw new Error(`Login failed (${response.status})`);
  }

  const profile = await response.json();

  return {
    basicToken,
    jiraUrl,
    username,
    profile,
  };
}

export async function testJiraConnection({ jiraUrl, username, password }) {
  const basicToken = btoa(`${username}:${password}`);
  const response = await fetch(`${jiraUrl}/rest/api/2/myself`, {
    method: "GET",
    headers: buildAuthHeaders(basicToken),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const profile = await response.json();

  return {
    basicToken,
    jiraUrl,
    username,
    profile,
  };
}
