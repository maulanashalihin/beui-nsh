import { SPRING_BOUNCY } from "../../lib/ease";
import { Accordion, type AccordionProps } from "./accordion";

/**
 * be-ui's Bouncy Accordion: the same accordion with an overshooting reveal
 * spring, so panels land past their height and settle back.
 */
export function BouncyAccordion(props: AccordionProps) {
  return <Accordion {...props} revealSpring={props.revealSpring ?? SPRING_BOUNCY} />;
}
