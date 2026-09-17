import { Locator, Page } from "@playwright/test";

export class RecruitmentPage {

    readonly page: Page
    readonly recruitmentButton: Locator
    //readonly jobTitleDropdown: Locator
    readonly vacancyDropDown: Locator
    readonly hiringManagerDropDown: Locator
    readonly methodOfApplication: Locator
    readonly statusDropdown: Locator
    readonly condidateName: Locator

    readonly addButton: Locator
    // Below are the AddCandidate Page locator
    readonly firstName: Locator
    readonly middleNmae: Locator
    readonly lastName: Locator
    readonly candidateVacancyDropDown: Locator
    readonly Email: Locator
    readonly contactNumber: Locator
    readonly resume: Locator
    readonly keywords: Locator
    readonly deteOfApplication: Locator



    constructor(page: Page) {
        this.page = page
        this.recruitmentButton = page.getByRole('link', { name: 'Recruitment' })
        //  this.jobTitelDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' }).locator('.oxd-select-text')
        this.vacancyDropDown = page.locator('.oxd-input-group').filter({ hasText: 'Vacancy' }).locator('.oxd-select-text')
        this.hiringManagerDropDown = page.locator('.oxd-input-group').filter({ hasText: 'Hiring Manager' }).locator('.oxd-select-text-input')
        this.methodOfApplication = page.locator('.oxd-input-group').filter({ hasText: 'Method of Application' })
            .locator('.oxd-select-text')
        this.statusDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Status' }).locator('.oxd-select-text')
        this.condidateName = page.getByRole('textbox', { name: 'Type for hints...' })

        //Added new Cadidate
        this.addButton = page.getByRole('button', { name: 'Add' })
        this.firstName = page.getByRole('textbox', { name: 'First Name' })
        this.middleNmae = page.getByRole('textbox', { name: 'Middle Name' })
        this.lastName = page.getByRole('textbox', { name: 'Last Name' })
        this.candidateVacancyDropDown = page.locator('.oxd-input-group').filter({ hasText: 'Vacancy' }).locator('.oxd-select-text')
        //  this.email = page.getByRole('textbox',{name:'Type here'})
        // this.email = page.getByPlaceholder('Type here')
        this.Email = page.getByPlaceholder('Type here').first();
        this.contactNumber = page.getByPlaceholder('Type here').nth(1)
        this.resume = page.locator('input[type="file"]')
        this.keywords = page.getByPlaceholder('Enter comma seperated words...')
        this.deteOfApplication = page.getByRole('textbox',{name:'yyyy-dd-mm'}

        )










    }



    async openRecruitment() {
        await this.recruitmentButton.click()

    }
    async selectJobTitle(jobTitle: string) {
        //     await this.jobTitelDropdown.click()
        //     //await this.page.getByText(jobTitle, { exact: true }).click()
        //    //await this.page.locator('.oxd-select-option').locator('span').filter({ hasText: jobTitle }).click()
        //    // await this.page.locator('.oxd-select-option').filter({hasText: jobTitle}).click()
        //    const options = this.page.locator('.oxd-select-option')
        //     console.log('Option count:', await options.count())
        //     console.log('Option text:', await options.allTextContents())
        //     const jobOption = options.filter({ hasText: jobTitle }).first()
        //     console.log('Job option count:', await options.filter({ hasText: jobTitle }).count())
        //     await jobOption.click()


        await this.page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
        await this.page.getByRole('option', { name: 'Automaton Tester' }).click()


    }
    async selectVacancy(vacancy: string) {
        await this.vacancyDropDown.click()
        await this.page.getByRole('option', { name: vacancy }).click()

    }
    async selectHiringManager(HiringManager: string) {
        await this.hiringManagerDropDown.click()
        await this.page.getByRole('option', { name: HiringManager }).click()

    }
    async selectMethodOfApplication(method: string) {
        await this.methodOfApplication.click()
        await this.page.getByRole('listbox').getByText(method, { exact: true }).click()
    }
    async selectStatus(method: string) {
        await this.statusDropdown.click()
        await this.page.getByRole('listbox').getByText(method, { exact: true }).click()
    }

    async SelectCandidateName(candidateName: string) {
        await this.condidateName.click()
        // await this. page.getByRole('textbox',{name:'Type for hints...'})
        await this.condidateName.fill(candidateName)

    }
    async ClickOnAddButton() {
        await this.addButton.click()
    }
    async enterFirstName(FirstName: string) {
        await this.firstName.fill(FirstName)

    }
    async enterMiddleName(MiddleName: string) {
        await this.middleNmae.fill(MiddleName)
    }
    async enterLastName(LastName: string) {
        await this.lastName.fill(LastName)

    }
    async selectCandidateVacancy(vacancy: string) {
        await this.candidateVacancyDropDown.click()
        await this.page.getByRole('option', { name: vacancy }).click()

    }
    async enterEmail(email: string) {
        await this.Email.fill(email)
    }
    async enterContactNumber(number: string) {
        await this.contactNumber.fill(number)
    }
    async enterKeywords(Keywords: string) {
        await this.keywords.fill(Keywords)

    }
    async selectFile(filePath: string){
        await this.resume.setInputFiles(filePath)
    }
    async enterDateApplication(date: string){
        await this.deteOfApplication.fill(date)

    }
}