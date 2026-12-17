const permissions = {
  read: true,
  write: false,
  edit: true,
  delete: false,
};

function checkPermissions(permissions, ...actions) {
  const obj = { allowed: [], denied: [], unknown: [] };

  for (let i = 0; i < actions.length; i++) {
    console.log(permissions[actions[i]]);
  }
}

console.log(checkPermissions(permissions, "read", "write", "edit", "share"));
