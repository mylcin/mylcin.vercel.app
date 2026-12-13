import { localeMeta } from '@/i18n/config';
import {
  format,
  formatDate,
  formatDuration,
  monthsBetween,
} from '@/i18n/format';
import { searchable } from '../engine/suggest';
import { Cmd, ErrorText, Line, Muted, Rows, Strong } from '../output';
import { fail, type Command, type CommandContext } from './types';

function summaryOf(ctx: CommandContext, name: string) {
  const summaries = ctx.t.console.commands as Record<string, string>;
  return summaries[name]
    ? format(summaries[name], { city: ctx.index.profile.city })
    : '';
}

function Usage({ ctx, command }: { ctx: CommandContext; command: Command }) {
  return (
    <>
      <Line>
        <Strong>{command.name}</Strong> — {summaryOf(ctx, command.name)}
      </Line>
      <Line className="text-muted">
        {format(ctx.t.console.out.usage, {
          usage: command.usage ?? command.name,
        })}
      </Line>
      {command.aliases?.length ? (
        <Line className="text-muted">≈ {command.aliases.join(', ')}</Line>
      ) : null}
    </>
  );
}

export const help: Command = {
  name: 'help',
  aliases: ['?', 'h', 'man'],
  usage: 'help [command]',
  run(ctx, { args }) {
    const visible = ctx.commands.filter(c => !c.hidden);
    if (args[0]) {
      const command = visible.find(
        c => c.name === args[0] || c.aliases?.includes(args[0])
      );
      if (!command) {
        return fail(
          <ErrorText>
            {format(ctx.t.console.out.noManual, { page: args[0] })}
          </ErrorText>
        );
      }
      return <Usage ctx={ctx} command={command} />;
    }
    return (
      <>
        <Line className="text-muted">{ctx.t.console.out.helpTitle}</Line>
        <Rows
          className="mt-1"
          rows={visible.map(command => {
            const { name } = command;
            return [
              // Commands that need an argument are typed in, not run.
              command.needsArgument ? (
                <Cmd key="name" fill={`${name} `}>
                  {name}
                </Cmd>
              ) : (
                <Cmd key="name" run={name}>
                  {name}
                </Cmd>
              ),
              <span key="summary">{summaryOf(ctx, command.name)}</span>,
            ];
          })}
        />
        <Line className="mt-[1lh] text-muted">
          {ctx.t.console.out.helpFooter}
        </Line>
      </>
    );
  },
};

function careerDuration(ctx: CommandContext) {
  const months = monthsBetween(ctx.index.profile.careerStart, new Date());
  return {
    version: `${Math.floor(months / 12)}.${months % 12}`,
    text: formatDuration(months, ctx.locale, ctx.t.about),
    since: formatDate(
      ctx.index.profile.careerStart,
      ctx.locale,
      'monthYearLong'
    ),
  };
}

export const whoami: Command = {
  name: 'whoami',
  run(ctx) {
    const { name } = ctx.index.profile;
    const command = 'cat ~/readme.md';
    const [before, after] = format(ctx.t.console.out.whoami, {
      name: name.split(' ')[0],
    }).split('{command}');
    return (
      <Line>
        {before}
        <Cmd run={command}>{command}</Cmd>
        {after}
      </Line>
    );
  },
};

const MONOGRAM = String.raw` __  __  __   __
|  \/  | \ \ / /
| |\/| |  \ V /
| |  | |   | |
|_|  |_|   |_|  `;

export const neofetch: Command = {
  name: 'neofetch',
  aliases: ['fastfetch'],
  run(ctx) {
    const { t, index, locale } = ctx;
    const labels = t.console.out.neofetch;
    const { text, since } = careerDuration(ctx);
    const title = `${index.profile.handle}@${searchable(index.profile.city)}`;
    const theme = ctx.theme.resolved
      ? t.console.out.themeNames[ctx.theme.resolved]
      : '—';
    const rows: [string, string][] = [
      [labels.os, labels.osValue],
      [labels.host, index.profile.employer ?? '—'],
      [labels.uptime, `${text} (${since})`],
      [labels.location, `${index.profile.city}, ${index.profile.country}`],
      [labels.role, index.profile.role],
      [labels.stack, index.profile.stack.join(', ')],
      [labels.languages, index.profile.languages],
      [labels.hobbies, index.profile.hobbies],
      [labels.theme, `${theme} · ${localeMeta[locale].label}`],
    ];
    const swatches = [
      'bg-fg',
      'bg-muted',
      'bg-accent',
      'bg-ok',
      'bg-warn',
      'bg-err',
    ];

    return (
      <div className="flex flex-col gap-x-8 gap-y-3 sm:flex-row">
        <pre aria-hidden="true" className="text-accent-ink">
          {MONOGRAM}
        </pre>
        <div>
          <Line>
            <Strong>{title}</Strong>
          </Line>
          <div aria-hidden="true" className="text-faint">
            {'─'.repeat(title.length)}
          </div>
          <Rows
            rows={rows.map(([label, value]) => [
              <Strong key="l">{label}</Strong>,
              <span key="v">{value}</span>,
            ])}
          />
          <div aria-hidden="true" className="mt-2 flex">
            {swatches.map(swatch => (
              <span key={swatch} className={`h-3 w-6 ${swatch}`} />
            ))}
          </div>
        </div>
      </div>
    );
  },
};

export const history: Command = {
  name: 'history',
  run(ctx) {
    if (!ctx.history.length)
      return <Muted>{ctx.t.console.out.noHistory}</Muted>;
    return (
      <Rows
        rows={ctx.history.map((entry, i) => [
          <Muted key="n">{String(i + 1).padStart(3, ' ')}</Muted>,
          <Cmd key="c" run={entry}>
            {entry}
          </Cmd>,
        ])}
      />
    );
  },
};

export const date: Command = {
  name: 'date',
  run(ctx) {
    return new Intl.DateTimeFormat(localeMeta[ctx.locale].intl, {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: ctx.index.profile.timeZone,
    }).format(new Date());
  },
};

export const echo: Command = {
  name: 'echo',
  usage: 'echo <text>',
  needsArgument: true,
  run: (_ctx, { args }) => args.join(' '),
};
