import 'bootstrap/dist/css/bootstrap.css';
import i18next from "./i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next, I18nextProvider } from 'react-i18next';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';
import { createBrowserHistory } from 'history';
import configureStore from './store/configureStore';
import App from './App';

import * as enTranslations from "./locales/en";
import * as frTranslations from "./locales/fr";
import * as itTranslations from "./locales/it";

import registerServiceWorker from './registerServiceWorker';


// Create browser history to use in the Redux store
const baseUrl = document.getElementsByTagName('base')[0].getAttribute('href') as string;
const history = createBrowserHistory({ basename: baseUrl });

// Get the application-wide store instance, prepopulating with state from the server where available.
const store = configureStore(history);


const resources = {
    en: { messages: enTranslations },
    fr: { messages: frTranslations },
    it: { messages: itTranslations }
};
const i18n = i18next.use(LanguageDetector).use(initReactI18next);
i18n.init({
    react: {
        wait: true,
    },
    resources: resources,
    lng: 'en',
    fallbackLng: 'en',
    keySeparator: '.',
    interpolation: {
        escapeValue: false,
    },
    ns: ['messages'],
    defaultNS: 'messages',
    fallbackNS: [],
});


ReactDOM.render(
    <Provider store={store}>
        <ConnectedRouter history={history}>
            <I18nextProvider i18n={i18n}>
                <App />
            </I18nextProvider>
        </ConnectedRouter>
    </Provider>,
    document.getElementById('root'));

registerServiceWorker();
