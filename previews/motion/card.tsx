import { Text } from "nsh";
import { Button } from "../../components/motion/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/motion/card";

export function Demo() {
  return (
    <Card className="w-full max-w-80">
      <CardHeader>
        <CardTitle>Weekly summary</CardTitle>
        <CardDescription>Steady growth, mostly from referrals.</CardDescription>
      </CardHeader>
      <CardContent>
        <Text class="text-sm text-muted-foreground">Sessions are up 12% this week.</Text>
      </CardContent>
      <CardFooter>
        <Button size="sm">
          <Text>View report</Text>
        </Button>
        <Button size="sm" variant="ghost">
          <Text>Dismiss</Text>
        </Button>
      </CardFooter>
    </Card>
  );
}
