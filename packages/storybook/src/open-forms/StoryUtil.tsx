import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Form, Formio, Templates } from 'react-formio';
import OpenFormsModule from '@open-formulieren/sdk/formio-module';
import OFLibrary from '@open-formulieren/sdk/formio-templates';
import '@open-formulieren/sdk/styles.css';
// `?inline` gives the CSS as a string, so that it is not added to the page for all other stories
import openFormsTheme from '@gemeente-denhaag/open-forms/dist/index.css?inline';

export type FormConfiguration = { type: string; components: { type: string; key: string; label: string }[] };

// Add the theme once, but keep it turned off until an Open Forms story is visible. The fonts are already loaded for all
// stories: defining them again would reload them for every story, which makes the text flicker.
const themeStyle = document.createElement('style');
themeStyle.media = 'not all';
themeStyle.textContent = openFormsTheme.replace(/@font-face\s*\{[^}]*\}/g, '');
document.head.append(themeStyle);

let visibleStories = 0;

export const useOpenFormsTheme = () => {
  useLayoutEffect(() => {
    visibleStories += 1;
    themeStyle.media = 'all';

    return () => {
      visibleStories -= 1;
      if (visibleStories === 0) {
        themeStyle.media = 'not all';
      }
    };
  }, []);
};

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
  useOpenFormsTheme();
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
  key: string;
  label: string;
  extraComponentProperties?: object;
};

export const SingleFormioComponent: React.FC<SingleFormioComponentProps> = ({
  type,
  key,
  label,
  extraComponentProperties = {},
}) => {
  const component = { type, key, label, ...extraComponentProperties };
  return <RenderFormioForm form={{ type: 'form', components: [component] }} />;
};
