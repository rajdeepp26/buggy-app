type User = { id: string; name: string; address?: { city?: string; street?: string } };

const users: Record<string, User> = {
  '1': { id: '1', name: 'Alice', address: { city: 'Metropolis', street: 'Main St' } },
  '0': { id: '0', name: 'Bob' } // address intentionally missing to trigger null pointer bug
};

export function getUser(id: string): User | null {
  return users[id] || null;
}

export function getUserProfile(id: string) {
  const user = getUser(id);
  if (!user) throw new Error('User not found');

  // BUG: assume address always exists
  return {
    id: user.id,
    name: user.name,
    city: user.address!.city // if address is undefined this throws TypeError
  };
}
