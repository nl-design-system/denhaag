import React, { useEffect, useState } from 'react';
import { Form, Formio, Templates } from 'react-formio';
import OpenFormsModule from '@open-formulieren/sdk/formio-module';
import OFLibrary from '@open-formulieren/sdk/formio-templates';
import '@open-formulieren/sdk/styles.css';
import '@gemeente-denhaag/open-forms/dist/index.css';

export type FormConfiguration = { type: string; components: { type: string; key?: string; label: string }[] };

const useOpenFormsConfiguration = () => {
  const [isConfigured, setIsConfigured] = useState(Templates.current === OFLibrary);

  useEffect(() => {
    if (!isConfigured && Templates.current !== OFLibrary) {
      Formio.use(OpenFormsModule);
      Templates.current = OFLibrary;
      setIsConfigured(true);
    }
  }, [isConfigured]);

  return isConfigured;
};

const RenderFormioForm: React.FC<{ form: FormConfiguration }> = ({ form }) => {
  const isConfigured = useOpenFormsConfiguration();

  if (!isConfigured) {
    return null;
  }
  return (
    <Form
      form={form}
      submission={{}}
      options={{
        noAlerts: true,
        language: 'nl',
        baseUrl: '',
        evalContext: {
          ofPrefix: 'openforms-',
          requiredFieldsWithAsterisk: false,
        },
        ofContext: {
          submissionUuid: '426c8d33-6dcb-4578-8208-f17071a4aebe',
        },
      }}
    />
  );
};

type SingleFormioComponentProps = {
  type: string;
  componentKey?: string;
  label: string;
  extraComponentProperties?: object;
};

export const SingleFormioComponent: React.FC<SingleFormioComponentProps> = ({
  type,
  componentKey,
  label,
  extraComponentProperties = {},
}) => {
  const component = { type, key: componentKey, label, ...extraComponentProperties };
  return <RenderFormioForm form={{ type: 'form', components: [component] }} />;
};
