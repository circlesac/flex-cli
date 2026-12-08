import { defineCommand, runMain } from "citty";
import { authCommand } from "./commands/auth/index.ts";
import { usersCommand } from "./commands/users/index.ts";
import { userCommand } from "./commands/user.ts";
import { orgCommand } from "./commands/org.ts";
import { docsCommand } from "./commands/docs/index.ts";
import { meCommand } from "./commands/me.ts";
import { uploadCommand } from "./commands/upload.ts";
import { scheduleCommand } from "./commands/schedule.ts";
import { notificationsCommand } from "./commands/notifications/index.ts";
import { checkinCommand } from "./commands/checkin/index.ts";
import { checkForUpdate } from "./lib/update-check.ts";
import pkg from "../package.json";

const main = defineCommand({
  meta: {
    name: "flexhr",
    version: (pkg as { version?: string }).version,
    description: "CLI for Flex HR (flex.team)",
  },
  subCommands: {
    auth: authCommand,
    users: usersCommand,
    user: userCommand,
    org: orgCommand,
    docs: docsCommand,
    me: meCommand,
    upload: uploadCommand,
    schedule: scheduleCommand,
    notifications: notificationsCommand,
    checkin: checkinCommand,
  },
});

await checkForUpdate();
runMain(main);
