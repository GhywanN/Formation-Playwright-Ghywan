// Generated from: features\login.feature
import { test } from "../../fixtures/pages.ts";

test.describe('Login', () => {

  test('Successful login', async ({ Given, When, Then, And, inventoryPage, loginPage }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter my username "standard_user"', null, { loginPage }); 
    await And('I enter my password "secret_sauce"', null, { loginPage }); 
    await And('I click the login button', null, { loginPage }); 
    await Then('I should see the products page', null, { inventoryPage }); 
  });

  test('Unsuccessful login with locked out user', async ({ Given, When, Then, And, loginPage }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter my username "locked_out_user"', null, { loginPage }); 
    await And('I enter my password "secret_sauce"', null, { loginPage }); 
    await And('I click the login button', null, { loginPage }); 
    await Then('I should see an error message "Epic sadface: Sorry, this user has been locked out."', null, { loginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I enter my username \"standard_user\"","stepMatchArguments":[{"group":{"start":20,"value":"\"standard_user\"","children":[{"start":21,"value":"standard_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And I enter my password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":20,"value":"\"secret_sauce\"","children":[{"start":21,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I click the login button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I should see the products page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I enter my username \"locked_out_user\"","stepMatchArguments":[{"group":{"start":20,"value":"\"locked_out_user\"","children":[{"start":21,"value":"locked_out_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And I enter my password \"secret_sauce\"","stepMatchArguments":[{"group":{"start":20,"value":"\"secret_sauce\"","children":[{"start":21,"value":"secret_sauce","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I click the login button","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Epic sadface: Sorry, this user has been locked out.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Epic sadface: Sorry, this user has been locked out.\"","children":[{"start":31,"value":"Epic sadface: Sorry, this user has been locked out.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end

// Source hash: d03adb96