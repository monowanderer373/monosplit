import{test,expect}from'@playwright/test'
import{mkdir}from'node:fs/promises'
import{setupIssue08,tripLedgerId}from'./fixtures/issue08'
import{enterQuickAmount}from'./fixtures/quickAdd'
for(const width of[320,390])test(`full screen split draft, Back, Apply and keyboard ${width}`,async({page})=>{
 const state=await setupIssue08(page);await page.setViewportSize({width,height:844});await page.goto('/space/'+tripLedgerId);await page.getByRole('button',{name:'Quick add expense',exact:true}).click();const quick=page.getByRole('dialog',{name:'Quick Add',exact:true});await enterQuickAmount(quick,'100');const trigger=quick.getByRole('button',{name:'Split expense',exact:true});await expect(trigger).toContainText('Split');expect((await trigger.boundingBox())!.height).toBeGreaterThanOrEqual(44);await mkdir('test-results/quick-split-page',{recursive:true});await page.screenshot({path:`test-results/quick-split-page/entry-${width}.png`});await trigger.click();const split=page.getByRole('dialog',{name:'Split expense',exact:true});await expect(split).toBeVisible();await expect(split.getByRole('checkbox')).toHaveCount(4);await expect(split.getByRole('checkbox',{name:'You',exact:true})).toBeChecked();await expect(split.getByRole('checkbox',{name:'Alex',exact:true})).not.toBeChecked();await expect(split.locator('.qa-trip-context')).toBeHidden();await expect(split.locator('.qa-handle')).toHaveCount(0);await expect(page.locator('.qa-split-page-host .qa-scrim')).toHaveCount(0);await expect(split).toHaveCSS('animation-duration','0.25s');await page.waitForTimeout(280);const box=(await split.boundingBox())!;expect(box.y).toBe(0);expect(box.height).toBe(844);expect(box.width).toBe(width);for(const label of await split.locator('.qa-split-person label').all()){await expect(label).toBeInViewport();expect((await label.boundingBox())!.height).toBeGreaterThanOrEqual(44)}await page.screenshot({path:`test-results/quick-split-page/full-${width}.png`});await split.getByRole('button',{name:'Select all',exact:true}).click();await split.getByRole('button',{name:'Apply split',exact:true}).click();await expect(split).toHaveAttribute('data-leaving','true');await expect(split).toHaveCSS('animation-name','qa-split-exit');await expect(split).toHaveCount(0);await expect(trigger).toContainText('Split · 4 people');await expect(trigger).toBeFocused();expect(state.ledger.writes).toHaveLength(0);await trigger.click();await expect(split.getByRole('checkbox',{name:'Alex',exact:true})).toBeChecked();await split.getByRole('button',{name:'Only me',exact:true}).click();await split.getByRole('button',{name:'Change consumers',exact:true}).click();await page.goBack();await expect(split).toHaveCount(0);await expect(quick).toBeVisible();await trigger.click();await expect(split.getByRole('checkbox',{name:'Alex',exact:true})).toBeChecked();await split.getByRole('button',{name:'Amounts',exact:true}).click();const input=split.getByRole('textbox',{name:'Share for Alex',exact:true});await input.focus();await page.evaluate(()=>{Object.defineProperty(window.visualViewport,'height',{configurable:true,get:()=>420});window.visualViewport!.dispatchEvent(new Event('resize'))});await expect.poll(()=>split.evaluate(e=>e.getBoundingClientRect().height)).toBe(420);await input.scrollIntoViewIfNeeded();await input.fill('25');const apply=(await split.getByRole('button',{name:'Apply split',exact:true}).boundingBox())!;expect(apply.y+apply.height).toBeLessThanOrEqual(420);await page.screenshot({path:`test-results/quick-split-page/keyboard-${width}.png`});await page.evaluate(()=>{Reflect.deleteProperty(window.visualViewport!,'height');window.visualViewport!.dispatchEvent(new Event('resize'))});await split.getByRole('button',{name:'Back to Quick Add',exact:true}).click();await expect(split).toHaveCount(0);await expect(trigger).toContainText('4 people');expect(state.ledger.writes).toHaveLength(0)
})
test('reduced motion removes entry and exit animations',async({page})=>{await setupIssue08(page);await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/space/'+tripLedgerId);await page.getByRole('button',{name:'Quick add expense',exact:true}).click();await page.getByRole('button',{name:'Split expense',exact:true}).click();const split=page.getByRole('dialog',{name:'Split expense',exact:true});await expect(split).toHaveCSS('animation-name','none');await split.getByRole('button',{name:'Back to Quick Add',exact:true}).click();await expect(split).toHaveCount(0)})

test('tall mobile keyboard leaves multiple touchable members and a reachable Apply button', async ({ page }) => {
  const state = await setupIssue08(page)
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto('/space/' + tripLedgerId)
  await page.getByRole('button', { name: 'Quick add expense', exact: true }).click()
  const quick = page.getByRole('dialog', { name: 'Quick Add', exact: true })
  await enterQuickAmount(quick, '100')
  await quick.getByRole('button', { name: 'Split expense', exact: true }).click()
  const split = page.getByRole('dialog', { name: 'Split expense', exact: true })
  await split.getByRole('button', { name: 'Amounts', exact: true }).click()
  const input = split.getByRole('textbox', { name: 'Share for You', exact: true })
  await input.focus()

  await page.evaluate(() => {
    const viewport = window.visualViewport!
    Object.defineProperty(viewport, 'height', { configurable: true, value: 290 })
    Object.defineProperty(viewport, 'offsetTop', { configurable: true, value: 28 })
    viewport.dispatchEvent(new Event('resize'))
  })

  const alex = split.getByRole('checkbox', { name: 'Alex', exact: true })
  const apply = split.getByRole('button', { name: 'Apply split', exact: true })
  await expect.poll(() => split.evaluate(dialog => {
    const area = dialog.querySelector('.qa-split-scroll')!.getBoundingClientRect()
    const row = dialog.querySelector('[aria-label="Share for You"]')!.closest('.qa-split-person')!.getBoundingClientRect()
    const checkbox = dialog.querySelector('[aria-label="Alex"]')!.getBoundingClientRect()
    const button = dialog.querySelector('.qa-panel-footer')!.getBoundingClientRect()
    return {
      roomForMembers: area.height >= 120,
      focusedRowVisible: row.top >= area.top && row.bottom <= area.bottom,
      nextMemberVisible: checkbox.top >= area.top && checkbox.bottom <= area.bottom,
      applyAboveKeyboard: button.bottom <= 318,
    }
  })).toEqual({
    roomForMembers: true,
    focusedRowVisible: true,
    nextMemberVisible: true,
    applyAboveKeyboard: true,
  })
  await alex.tap()
  await expect(alex).toBeChecked()
  await expect(apply).toBeVisible()
  expect(state.ledger.writes).toHaveLength(0)
})
