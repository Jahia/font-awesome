import {addComponent, addPage, pageUrl, publishSite, setUpSite, tearDownSite} from '../support/fontawesome';

const siteKey = 'fontawesomesmoke';
const pageName = 'welcome';

const addIcon = (name: string, faIcon: string): Cypress.Chainable<string> =>
    addComponent(siteKey, pageName, {name, primaryNodeType: 'fant:displayIcon', properties: [{name: 'faIcon', value: faIcon}]});

describe('Font Awesome - deployment', () => {
    before(() => {
        cy.login();
        setUpSite(siteKey);
        addPage(siteKey, pageName, 'Welcome');
        addIcon('user-icon', 'fa-user');
        publishSite(siteKey);
    });

    after(() => {
        cy.login();
        tearDownSite(siteKey);
    });

    it('has the font-awesome module started', () => {
        cy.apollo({queryFile: 'graphql/jcr/query/getStartedModulesVersion.graphql'}).then(response => {
            const ids = (response.data.dashboard.modules as {id: string}[]).map(module => module.id);
            expect(ids).to.include('font-awesome');
        });
    });

    it('renders a page of the site', () => {
        cy.request(pageUrl(siteKey, pageName)).its('status').should('eq', 200);
    });

    it('renders a display icon on the page', () => {
        cy.visit(pageUrl(siteKey, pageName));
        cy.get('i.fa-user').should('exist');
    });
});
