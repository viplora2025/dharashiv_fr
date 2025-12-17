import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, Info, XCircle } from "lucide-react";
import type { JSX } from "react";

export default function AlertExamples(): JSX.Element {
  return (
    <div className="space-y-4 p-4">

      {/* Default */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Default Alert</AlertTitle>
        <AlertDescription>
          This is a neutral informational message.
        </AlertDescription>
      </Alert>

      {/* Success */}
      <Alert variant="success">
        <CheckCircle className="h-4 w-4" />
        <AlertTitle>Success!</AlertTitle>
        <AlertDescription>
          Your action was completed successfully.
        </AlertDescription>
      </Alert>

      {/* Warning */}
      <Alert variant="warning">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>
          Please review this important information.
        </AlertDescription>
      </Alert>

      {/* Info */}
      <Alert variant="info">
        <Info className="h-4 w-4" />
        <AlertTitle>Information</AlertTitle>
        <AlertDescription>
          Here is something you might want to know.
        </AlertDescription>
      </Alert>

      {/* Destructive */}
      <Alert variant="destructive">
        <XCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Something went wrong. Please try again later.
        </AlertDescription>
      </Alert>

      

    </div>
  );
}
