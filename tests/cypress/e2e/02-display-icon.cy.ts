import {addComponent, addPage, pageUrl, publishSite, setUpSite, tearDownSite} from '../support/fontawesome';

// Values an editor could type in the icon field
const teamName = 'R&D <b>team</b>';
const stagingName = 'Q&A "staging" <u';

const siteKey = 'fontawesomeicons';
const pageName = 'icons';

const addIcon = (name: string, faIcon: string): Cypress.Chainable<string> =>
    addComponent(siteKey, pageName, {name, primaryNodeType: 'fant:displayIcon', properties: [{name: 'faIcon', value: faIcon}]});

describe('Font Awesome - display icon', () => {
    before(() => {
        cy.login();
        setUpSite(siteKey);
        addPage(siteKey, pageName);
        addIcon('user-icon', 'fa-user');
        addIcon('team-icon', teamName);
        addIcon('staging-icon', stagingName);
        publishSite(siteKey);
    });

    after(() => {
        cy.login();
        tearDownSite(siteKey);
    });

    beforeEach(() => {
        cy.visit(pageUrl(siteKey, pageName));
    });

    it('shows the chosen icon with its style class', () => {
        cy.get('i.fa-user').should('have.attr', 'class', 'fas fa-user');
    });

    it('keeps an icon name with markup characters as typed', () => {
        cy.get('i[class*="team"]').should('have.attr', 'class', `fa ${teamName}`);
        cy.get('body b').should('not.exist');
    });

    it('keeps an icon name with quotes as typed', () => {
        cy.get('i[class*="staging"]').should('have.attr', 'class', `fa ${stagingName}`);
        cy.get('body u').should('not.exist');
    });
});
