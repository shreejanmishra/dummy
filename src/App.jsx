import { PageLayout } from './components/presentational/ui/PageLayout.jsx';
import { FormStepperContainer } from './components/containers/FormStepperContainer.jsx';
import { DOM_IDS } from './config/domIds.js';
import { LABELS } from './config/labels.js';

export default function App() {
  return (
    <PageLayout title={LABELS.appTitle} subtitle={LABELS.appSubtitle} skipLinkLabel={LABELS.skipLink} mainId={DOM_IDS.main}>
      <FormStepperContainer />
    </PageLayout>
  );
}
