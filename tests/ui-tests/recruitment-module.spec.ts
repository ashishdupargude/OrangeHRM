import { test, expect } from '../../fixtures/hooks-fixture'
import { RecruitmentPage } from '../../pages/RecruitmentPage'

test('[Recruitment] Verify candidate search filters',{
    tag:['@UI', '@UAT'],
    annotation: {
        type: 'TestCaseLink',
        description: 'https://github.com/ashishdupargude/OrangeHRM.git'
    }
}, async ({ page,gotoUrl }) => {

  const recruitmentPage = new RecruitmentPage(page)

    await recruitmentPage.openRecruitment()
  await recruitmentPage.selectJobTitle('Automation Tester')
  await recruitmentPage.selectVacancy('Account Assistant')
  await recruitmentPage.selectHiringManager('Rahul Patil')
  await recruitmentPage.selectMethodOfApplication('Manual')
  await recruitmentPage.selectStatus('Application Initiated')
  //await recruitmentPage.SelectCandidateName('AD')


  //
  // await recruitmentPage.ClickOnAddButton()

  // await expect(page.getByText('Add Candidate', { exact: true })).toBeVisible()
  // await recruitmentPage.enterFirstName('Peter')
  // await recruitmentPage.enterMiddleName('M')
  // await recruitmentPage.enterLastName('Parker')


})

test('[Recruitment] Verify new candidate can be added', {
    tag: ['@UI', '@UAT'],
    annotation: {
        type: 'TestCaseLink',
        description: 'https://github.com/ashishdupargude/OrangeHRM.git'
    }
}, async ({ page, gotoUrl }) => {

    const recruitmentPage = new RecruitmentPage(page)

    await recruitmentPage.openRecruitment()
    await recruitmentPage.ClickOnAddButton()

    await expect(page.getByText('Add Candidate', { exact: true })).toBeVisible()

    await recruitmentPage.enterFirstName('Peter')
    await recruitmentPage.enterMiddleName('M')
    await recruitmentPage.enterLastName('Parker')
    await recruitmentPage.selectCandidateVacancy('Junior Account Assistant')
    await recruitmentPage.enterEmail('peter.parker@gmail.com')
    await recruitmentPage.enterContactNumber('1234567890')
    await recruitmentPage.enterKeywords('PP30')
    await recruitmentPage.selectFile('data/ui-data/1786510865659.pdf')
    await recruitmentPage.enterDateApplication('2026-17-09')
})