import { Text, View } from "nsh";
import { Scroll } from "nsh";
import { Table as BaseTable, TableBody, TableCell, TableHead, TableHeader, TableRow } from "nsh/base";
import { cn } from "../../lib/utils";

export interface TableColumn {
  key: string;
  label: string;
  /** Right-align numeric columns. */
  numeric?: boolean;
}

export interface TableProps {
  columns: TableColumn[];
  rows: Record<string, string>[];
  caption?: string;
  className?: string;
}

/**
 * be-ui's Table on NSH's base Table parts: hairline rows, muted header
 * labels, horizontal scroll when the columns outgrow the screen.
 */
export function Table(props: TableProps) {
  return (
    <Scroll horizontal style={{ flex: 1 }} class={cn("w-full", props.className)}>
      <BaseTable accessibilityLabel={props.caption}>
        <TableHeader>
          <TableRow class="border-b border-border">
            <Each of={props.columns} key={(column) => column.key}>
              {(column) => {
                const col = column();
                return (
                  <TableHead
                    class={cn(
                      "px-3 py-2",
                      col.numeric ? "items-end" : "items-start",
                    )}
                  >
                    <Text
                      class={cn(
                        "text-xs font-medium tracking-wide text-muted-foreground",
                        col.numeric ? "text-right" : "text-left",
                      )}
                    >
                      {col.label}
                    </Text>
                  </TableHead>
                );
              }}
            </Each>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Each of={props.rows} key={(_, index) => `row-${index}`}>
            {(row) => (
              <TableRow class="border-b border-border last:border-b-0">
                <Each of={props.columns} key={(column) => column.key}>
                  {(column) => {
                    const col = column();
                    return (
                      <TableCell class={cn("px-3 py-2.5", col.numeric ? "items-end" : "items-start")}>
                        <Text
                          class={cn(
                            "text-sm text-foreground",
                            col.numeric ? "text-right tabular-nums" : "text-left",
                          )}
                        >
                          {row()[col.key] ?? ""}
                        </Text>
                      </TableCell>
                    );
                  }}
                </Each>
              </TableRow>
            )}
          </Each>
        </TableBody>
      </BaseTable>
    </Scroll>
  );
}
