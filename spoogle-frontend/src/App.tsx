import './App.css';

import '@navikt/ds-css';
import React from 'react';

import { Alert } from '@navikt/ds-react';

import { Header } from './components/Header';
import { NodeComponent } from './components/NodeComponent';
import { Søk } from './components/Søk';
import { Resultattype, SøkContextProvider, useSøkeresultat } from './state/providers';

const App = () => {
    return (
        <>
            <Header />
            <div className={'my-20 flex w-[1000px] flex-1 flex-col items-center gap-10 self-center'}>
                <SøkContextProvider>
                    <Søk />
                    <Main />
                </SøkContextProvider>
            </div>
        </>
    );
};

const Main = () => {
    const søkeresultat = useSøkeresultat();
    switch (søkeresultat.type) {
        case Resultattype.SøkIkkeUtførtType:
            return <></>;
        case Resultattype.ResponsUtenPersonType:
            return <Alert variant="info">Det finnes ikke noe fødselsnummer knyttet til denne id-en i Spoogle</Alert>;
        case Resultattype.ResponsMedPersonType:
            return <NodeComponent node={søkeresultat.person.tree} path={søkeresultat.person.path} />;
    }
};

export default App;
