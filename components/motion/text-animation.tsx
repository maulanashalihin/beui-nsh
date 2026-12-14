import { createMotion, effect, signal, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export type TextAnimationVariant = "scramble" | "reveal" | "cascade" | "shimmer" | "chromatic";

export interface TextAnimationProps {
  text: string;
  variant?: TextAnimationVariant;
  className?: string;
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#";

function ScrambleText(props: { text: string; className?: string }) {
  const shown = signal(props.text.replace(/./g, " "));
  let timer: number | undefined;
  effect(() => {
    const target = props.text;
    let frame = 0;
    if (timer !== undefined) clearInterval(timer);
    timer = setInterval(() => {
      frame += 1;
      const settled = Math.floor(frame / 2);
      shown.set(
        target
          .split("")
          .map((ch, i) => {
            if (ch === " " || i < settled) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (settled >= target.length && timer !== undefined) clearInterval(timer);
    }, 42);
    return () => {
      if (timer !== undefined) clearInterval(timer);
    };
  });
  return <Text class={cn("font-mono text-foreground", props.className)}>{shown()}</Text>;
}

function Word(props: { word: string; index: number }) {
  const motion = createMotion({ enter: "fadeInUp", delay: Math.min(props.index, 10) * 70, duration: 380 });
  return (
    <Text style={motion.style} class="text-foreground">
      {props.word}
    </Text>
  );
}

function Letter(props: { char: string; index: number }) {
  const motion = createMotion({ enter: "fadeInUp", delay: Math.min(props.index, 16) * 35, duration: 320 });
  return (
    <Text style={motion.style} class="text-foreground">
      {props.char === " " ? " " : props.char}
    </Text>
  );
}

function Chromatic(props: { text: string; className?: string }) {
  const red = createMotion({ enter: { duration: 600, keyframes: { translateX: [7, 0], opacity: [0.85, 0] } } });
  const cyan = createMotion({ enter: { duration: 600, keyframes: { translateX: [-7, 0], opacity: [0.85, 0] } } });
  const main = createMotion({ enter: "fadeIn", duration: 420 });
  return (
    <View class="relative">
      <Text style={{ ...main.style, opacity: 1 }} class={cn("text-foreground", props.className)}>
        {props.text}
      </Text>
      <View class="pointer-events-none absolute inset-0">
        <Text style={red.style} class={cn("text-red-500", props.className)}>
          {props.text}
        </Text>
      </View>
      <View class="pointer-events-none absolute inset-0">
        <Text style={cyan.style} class={cn("text-cyan-500", props.className)}>
          {props.text}
        </Text>
      </View>
    </View>
  );
}

/**
 * be-ui's TextAnimation variants on NSH: scramble resolves glyphs into
 * the word, reveal/cascade stagger words/letters up, shimmer pulses, and
 * chromatic converges red/cyan ghosts into the text.
 */
export function TextAnimation(props: TextAnimationProps) {
  const variant = props.variant ?? "reveal";
  if (variant === "scramble") return <ScrambleText text={props.text} className={props.className} />;
  if (variant === "chromatic") return <Chromatic text={props.text} className={props.className} />;
  if (variant === "shimmer") {
    return (
      <Text class={cn("animate-pulse text-foreground", props.className)}>{props.text}</Text>
    );
  }
  if (variant === "cascade") {
    return (
      <View class={cn("flex-row flex-wrap", props.className)}>
        <Each of={props.text.split("")} key={(ch, i) => `${ch}-${i}`}>
          {(ch, i) => <Letter char={ch()} index={i()} />}
        </Each>
      </View>
    );
  }
  return (
    <View class={cn("flex-row flex-wrap gap-x-1.5", props.className)}>
      <Each of={props.text.split(/\s+/).filter(Boolean)} key={(word, i) => `${word}-${i}`}>
        {(word, i) => <Word word={word()} index={i()} />}
      </Each>
    </View>
  );
}
