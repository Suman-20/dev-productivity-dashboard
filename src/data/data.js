// export const metrics = {
//   leadTime: 3,        // in days
//   cycleTime: 2.5,     // in days
//   bugRate: 0.2,       // 20% as decimal
//   deployments: 6,
//   prs: 28
// };


export const metrics = {
  leadTime: { value: 3, trend: "up" },
  cycleTime: { value: 2.5, trend: "down" },
  bugRate: { value: 0.2, trend: "up" },
  deployments: { value: 6, trend: "down" },
  prs: { value: 28, trend: "up" }
};