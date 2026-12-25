/** True for a Moonlight game stream ("... Moonlight stream <host> <app>"), not the plain Moonlight launcher. */
export const isMoonlightStream = (target: string) => /moonlight.*\sstream\s+\S/i.test(target);
