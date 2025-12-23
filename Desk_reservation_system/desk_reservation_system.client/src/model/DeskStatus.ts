// bootleg enum
const DeskStatus = {
    Open: 0,
    Reserved: 1,
    Maintenance: 2
} as const;

export const DeskStatusLabel: Record<DeskStatus, string> = {
  0: "Open",
  1: "Reserved",
  2: "Maintenance"
};

export type DeskStatus = (typeof DeskStatus)[keyof typeof DeskStatus];
export { DeskStatus }