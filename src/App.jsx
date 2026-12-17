import { FormStepperContainer } from './components/containers/FormStepperContainer.jsx';
import { PageLayout } from './components/presentational/PageLayout.jsx';

export default function App() {
  return (
    <PageLayout title="Create your account" subtitle="Complete each step to finish your registration.">
      <FormStepperContainer />
    </PageLayout>
  );
}
