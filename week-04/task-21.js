// სირთულე: Foundation

// მოცემულია ობიექტი:
// const permissions = {
//   read: true,
//   write: false,
//   edit: true,
//   delete: false,
// };

// შექმენი ფუნქცია checkPermissions(permissions, ...actions), რომელიც:
// - მიიღებს ობიექტს და ნებისმიერი რაოდენობის მოქმედებას.
// - თუ მოქმედების მნიშვნელობა true არის, დაამატებს მას allowed მასივში.
// - თუ მოქმედების მნიშვნელობა false არის, დაამატებს მას denied მასივში.
// - თუ მოქმედება არ არსებობს, დაამატებს მას unknown მასივში.
// - არ შეცვლის თავდაპირველ ობიექტს.

const permissions = {
  read: true,
  write: false,
  edit: true,
  delete: false,
};

function checkPermissions(permissions, ...actions) {
  const obj = { allowed: [], denied: [], unknown: [] };

  for (let i = 0; i < actions.length; i++) {
    if (permissions[actions[i]]) {
      obj.allowed.push(actions[i]);
    } else if (permissions[actions[i]] === false) {
      obj.denied.push(actions[i]);
    } else {
      obj.unknown.push(actions[i]);
    }
  }

  return obj;
}

console.log(checkPermissions(permissions, "read", "write", "edit", "share"));

// {
//   allowed: ["read", "edit"],
//   denied: ["write"],
//   unknown: ["share"]
// }

console.log(checkPermissions(permissions, "delete", "download"));

// {
//   allowed: [],
//   denied: ["delete"],
//   unknown: ["download"]
// }

console.log(checkPermissions(permissions));

// {
//   allowed: [],
//   denied: [],
//   unknown: []
// }
