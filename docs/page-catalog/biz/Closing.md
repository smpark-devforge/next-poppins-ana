# 締め処理 — BizClosing

> 생성일 2026-12-22 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 화면 카탈로그 목차](../README.md)

| 항목 | 내용 |
|---|---|
| URL | `/biz/closing` |
| 화면 파일 | `pages/biz/Closing.tsx` (`BizClosing`) |
| URL 쿼리 키 | `focus`, `scenario`, `tab` |
| 포함 파일 | 화면·컴포넌트 16개, 1,392줄 |

## 화면 개요

대상 월의 마감을 진행하는 화면. 남은 오류(기간 예외)를 해소·다음 달 이월하고 마감을 가확정(기간 잠금)하며, 실적 독촉, 서비스 구분별 매출·지급 스냅숏 확인, 회계 연계(분개 서머리·정정 전표) 상태를 탭으로 보여 준다.

## 영역별 데이터 활용

| 영역 | 데이터 | 활용 |
|---|---|---|
| 헤더 (대상 월 「YYYY年M月分」·가확정 버튼 「締め処理仮確定」) | `closingTargetMonth(mockNow())`, [`useClosingSettingsStore.settings`](../../data-catalog/10-stores.md#closingsettingsstate) + [`useBizApprovalStore.requests`](../../data-catalog/10-stores.md#bizapprovalstate) → `applyApprovedClosingSettings` (lockDay, autoLock), `useBizPeriodStore.locks[period]`, `judgeLock(exceptions, deferredIds)` | 표시·변경: 대상 월과 가확정 예정일·자동 가확정 여부를 표시하고, 차단 오류가 없고 권한이 있을 때 가확정을 실행한다. 버튼 아래에 실행 불가 사유를 표시한다. |
| 표시 상태 셀렉트 「表示状態」 | `SCENARIOS` (blocked / other-division / ready / no-permission) → [`ClosingScenario`](../../code-catalog/05-billing.md#closingscenario) | 필터: 목업 시나리오(예외 있음·타 사업 구분 예외·예외 없음·권한 없음)를 전환해 화면 상태를 재현한다. |
| KPI 「実績の確定」「請求（システム売上）」「支払」「未対応のエラー」「仮確定」 | [`COOSYS_ORDERS`](../../data-catalog/11-datasets.md) (result 유무), `state.blockers.incompleteOrders`, `salesByCategory(...)` (systemSales, payment), `closing.blockingCount`, 이월 건수, `locks[period].at` | 집계: 확정 실적/전체, 대상 월 청구서 기준 매출·지급 합계, 차단 오류 수와 이월 수, 가확정 여부·일시를 표시한다. |
| 탭 「例外一覧」 — 오류 목록 「エラー一覧」 (「種別」「対象・担当」「内容」「経過」「アクション」) | `buildClosingExceptions({ scenario, division: 'childcare', paymentMembers, clientOverlays, dataCheckAssignments, methodChangeRequests, memberDebitApplications, couponPending, deferredIds, negativeResolutions, today })` → [`PeriodException`](../../data-catalog/05-billing.md#periodexception) (kind, blocking, affectsMoney, odrno, memberNo, targetLabel, owner, detail, ageDays), [`useBizPeriodStore.nudges`](../../data-catalog/10-stores.md#bizperiodstate) | 표시·변경: 이월되지 않은 예외를 종류·차단 여부와 함께 보여 주고, 행마다 독촉·관련 화면 이동·다음 달 이월 버튼을 둔다. 오더/회원번호는 링크로 이동한다. |
| 탭 「例外一覧」 — 0엔 미만 청구/지급 처리 | `negativeAmountItems(state.warnings, negativeResolutions)` ([`NegativeAmountItem`](../../data-catalog/05-billing.md#negativeamountitem) id, side, targetNo, name, amountYen), [`useBizPeriodStore.negativeResolutions`](../../data-catalog/10-stores.md#bizperiodstate) | 변경: 마이너스 금액 항목을 환불 의뢰 생성 또는 다음 달 상계로 해소하고, 해소 완료 내역을 표시한다. |
| 탭 「例外一覧」 — 이월 목록 「翌月送りにした例外」 | `useBizPeriodStore.deferrals[id]` (at, by) | 변경: 이월한 예외와 이월 일시·조작자를 보여 주고 「戻す」로 이번 달 대상으로 되돌린다. |
| 탭 「実績督促」 | `ResultReminderPanel`: `pendingInvoiceOrders`/`withOverlays` ([`useOrderOverlayStore.overlays`](../../data-catalog/10-stores.md#orderoverlaystate), [`useClientOverlayStore.overlays`](../../data-catalog/10-stores.md#clientoverlaystate)), [`useBizCorporateStore.registered`](../../data-catalog/10-stores.md#bizcorporatestate), [`useContactLogStore.records`](../../data-catalog/10-stores.md#contactlogstate) | 변경: 실적 미보고 오더를 나니별·법인 청구 담당별로 묶어 경과·최근 연락을 보여 주고, `ContactComposer`로 연락을 보내 [`useContactLogStore.send`](../../data-catalog/10-stores.md#contactlogstate)에 기록한다. |
| 탭 「スナップショット」 — 「サービス区分別の売上・支払」 | `useBillingOrders()` (orders, invoices, masters, clients) → `salesByCategory(invoices, periodMonth, payoutYenByOrder(...), salesOrderFacts(...))`, `useBizPeriodStore.snapshotConfirmations[period]` | 집계: 대상 월 청구서에서 서비스 구분별 매출·지급·구성비를 집계하고, 가확정 후 합계를 확인 완료로 기록한다. |
| 탭 「会計連携」 — 「仕訳サマリーの送信」·「締め後の訂正（訂正伝票）」 | `locks[period]` (송신 여부·일시), `correctionsInMonth([...buildSalesCorrections(), ...toSalesCorrections(useBizRedBlackStore.pairs, approvedIds)], periodMonth)` (category, amount, reason, source) | 표시: 가확정 여부로 분개 서머리 송신 상태를 보여 주고, 대상 월의 kintone 정정과 승인된 PS 적흑 정정 금액·이유를 나열한다. |

## 검색·필터 조건

- 탭: URL 쿼리 `tab` (exceptions / reminders / snapshot / accounting)
- 「表示状態」: URL 쿼리 `scenario` (blocked / other-division / ready / no-permission)
- 「すべて」/「請求・支払に効くもの」: URL 쿼리 `focus` (all / money) — money면 `moneyOnly`로 금액 영향 예외만 표시

## 조작과 데이터 변경

| 조작 | 바뀌는 데이터 |
|---|---|
| 締め処理仮確定 | `useBizPeriodStore.lockPeriod(period, operator, deferredCount)` + `useSaveMonthRosters()(period)` → [`useCorporateRosterSnapshotStore.saveMonth`](../../data-catalog/10-stores.md#corporaterostersnapshotstate) — 기간 잠금 기록과 법인 계약별 월 명부 스냅숏 저장 |
| 催促を送る | `useBizPeriodStore.nudge(id, operator)` — 담당 부서 독촉 기록(횟수 표시) |
| 翌月送り / 戻す | `useBizPeriodStore.defer(id, period, operator)` / `undefer(id)` — 가확정 판정에서 제외·복귀 |
| 返金依頼を作る | `useBizReceivablesStore.createRefundRequest({ memberNo, amountYen, cause: 'overbilling', ... })` 후 `resolveNegative(id, 'refund', operator, refundId)` |
| 翌月の請求/支払と相殺 | `useBizPeriodStore.resolveNegative(id, 'offset', operator)` |
| 確認済みにする | `useBizPeriodStore.confirmSnapshot(period, operator, { salesYen, paymentYen })` — 가확정 후·권한 있을 때만, 감사 로그에 남음 |
| 突合へ / 回収方法の変更へ / 料金表へ / 修正へ / 締めの処理設定 / 送信内容を確認する / 訂正伝票を起票する | /biz/coupons, /biz/collections?tab=errors, /biz/masters, /biz/data-check, /biz/closing/settings, /biz/accounting, /biz/adjustments?tab=entry로 이동 |

## 목업 특이사항

- 화면 문구대로 가확정은 기록만 되고 실제 마감(배치·회계 송신)은 실행되지 않는다. 분개 서머리 '송신 완료'도 `locks[period]` 존재 여부로만 표시한다.
- 예외 목록은 [`buildClosingExceptions`](../../data-catalog/11-datasets.md)가 시나리오(`scenario`)와 여러 스토어·목업 데이터로 화면에서 매번 계산한다. 「表示状態」 셀렉트는 목업 시연용이며 실제 구현에서는 없애고 권한·사업 구분은 로그인 정보에서 와야 한다.
- 사업 구분은 `DIVISION = 'childcare'`로 하드코딩되어 있다.
- 기간 잠금·이월·독촉·마이너스 해소·스냅숏 확인은 zustand persist(`biz-period`)로 브라우저에만 저장된다. 실제 구현 시 마감 기간(잠금) 테이블과 예외 처리 이력 테이블이 필요하다.
- 기준일과 대상 월은 `mockNow()`와 `closingTargetMonth`로 정해진다.

## 사용 데이터 (자동 추출)

화면 본체와 포함 컴포넌트의 import·호출을 따라가 모은 목록입니다. 「경유」가 lib인 데이터셋은 화면이 부르는 업무 로직 모듈 안에서 읽는 것입니다.

### 상태 저장소 (store) 19개

| store | 읽는 상태 | 호출하는 액션 | 사용 위치 |
|---|---|---|---|
| [`useBizApprovalStore`](../../data-catalog/10-stores.md#bizapprovalstate) | `requests` | — | useInvoiceIssuance, useMasterVersions, 화면 본체 |
| [`useBizCorporateStore`](../../data-catalog/10-stores.md#bizcorporatestate) | `registered`, `registeredOverrides`, `registeredServices` | — | biz/ResultReminderPanel, useMasterVersions, useSaveMonthRosters |
| [`useBizCouponStore`](../../data-catalog/10-stores.md#bizcouponstate) | `voucherObservations` | — | useCouponPipeline |
| [`useBizDataCheckStore`](../../data-catalog/10-stores.md#bizdatacheckstate) | `assignments` | — | 화면 본체 |
| [`useBizMemberRequestStore`](../../data-catalog/10-stores.md#bizmemberrequeststate) | `enrollments` | — | useSaveMonthRosters |
| [`useBizOperatorStore`](../../data-catalog/10-stores.md#bizoperatorstate) | `current` | — | 화면 본체 |
| [`useBizPeriodStore`](../../data-catalog/10-stores.md#bizperiodstate) | `deferrals`, `locks`, `negativeResolutions`, `nudges`, `snapshotConfirmations` | `confirmSnapshot`, `defer`, `lockPeriod`, `nudge`, `resolveNegative`, `undefer` | useInvoiceIssuance, 화면 본체 |
| [`useBizReceivablesStore`](../../data-catalog/10-stores.md#bizreceivablesstate) | `clearedPayments`, `differences`, `importedClearings`, `methodChangeRequests` | `createRefundRequest` | useBillingOrders, 화면 본체 |
| [`useBizRedBlackStore`](../../data-catalog/10-stores.md#bizredblackstate) | `pairs` | — | 화면 본체 |
| [`useClientOverlayStore`](../../data-catalog/10-stores.md#clientoverlaystate) | `overlays` | — | biz/ResultReminderPanel, useBillingOrders, useMasterVersions 외 1 |
| [`useClosingSettingsStore`](../../data-catalog/10-stores.md#closingsettingsstate) | `settings` | — | useInvoiceIssuance, 화면 본체 |
| [`useContactLogStore`](../../data-catalog/10-stores.md#contactlogstate) | `records` | `send` | biz/ContactComposer, biz/ResultReminderPanel |
| [`useCorporateRosterSnapshotStore`](../../data-catalog/10-stores.md#corporaterostersnapshotstate) | — | `saveMonth` | useSaveMonthRosters |
| [`useCorporateRosterStore`](../../data-catalog/10-stores.md#corporaterosterstate) | `leaves` | — | useMasterVersions, useSaveMonthRosters |
| [`useCouponSettlementStore`](../../data-catalog/10-stores.md#couponsettlementstate) | `confirmations` | — | useCouponPipeline |
| [`useMemberOrderStore`](../../data-catalog/10-stores.md#memberorderstate) | `orders` | — | useCouponPipeline, useMasterVersions |
| [`useMemberPaymentRegistrationStore`](../../data-catalog/10-stores.md#memberpaymentregistrationstate) | `byMember` | — | 화면 본체 |
| [`useOrderOverlayStore`](../../data-catalog/10-stores.md#orderoverlaystate) | `overlays` | — | biz/ResultReminderPanel, useBillingOrders, useCouponPipeline 외 1 |
| [`useRegisteredClientsStore`](../../data-catalog/10-stores.md#registeredclientsstate) | `clients` | — | useMasterVersions, 화면 본체 |

데이터 hook·lib 안에서만 쓰는 store: [`useMemberFunnelStore`](../../data-catalog/10-stores.md#memberfunnelstate)

### 데이터 hook 1개

| hook | 파일 | 사용 위치 |
|---|---|---|
| `useCoosysClientsMerged` | `hooks/data/useClientBridge.ts` | useSaveMonthRosters |

### 엔티티·타입 7개

[`CalcMasters`](../../data-catalog/06-master.md#calcmasters) · [`ConfirmedCouponInput`](../../data-catalog/03-order.md#confirmedcouponinput) · [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) · [`CouponPipelineRow`](../../data-catalog/05-billing.md#couponpipelinerow) · [`InvoiceIssuance`](../../data-catalog/05-billing.md#invoiceissuance) · [`NegativeAmountItem`](../../data-catalog/05-billing.md#negativeamountitem) · [`PeriodException`](../../data-catalog/05-billing.md#periodexception)

### 목업 레코드 데이터 14개

실제 구현에서는 API·DB 조회로 바뀌어야 할 견본 데이터입니다.

| 데이터셋 | 건수 | 요소 타입 | 경유 | 정의 파일 |
|---|--:|---|---|---|
| `BILLING_SEGMENTS` | 15 | [`BillingSegment`](../../data-catalog/05-billing.md#billingsegment) | lib | `lib/biz-billing.ts` |
| `CONTACT_TEMPLATES` | 13 | [`ContactTemplate`](../../data-catalog/07-communication.md#contacttemplate) | 직접 | `lib/customer-contact.ts` |
| `CONTRACTORS` | 13 | [`Contractor`](../../data-catalog/04-corporate.md#contractor) | lib | `lib/master/contractor.ts` |
| `DUNNING_RULES` | 5 | [`DunningRule`](../../data-catalog/05-billing.md#dunningrule) | lib | `lib/biz-dunning.ts` |
| `FEE_DEFINITIONS` | 3 | [`FeeDefinition`](../../data-catalog/05-billing.md#feedefinition) | lib | `lib/membership-fee.ts` |
| `JOURNAL_MAPPINGS` | 13 | [`JournalMappingRow`](../../data-catalog/05-billing.md#journalmappingrow) | lib | `lib/journal-mapping.ts` |
| `MEMBER_SERVICE_TYPES` | 18 | [`MemberServiceType`](../../data-catalog/06-master.md#memberservicetype) | lib | `lib/service-hierarchy.ts` |
| `MUNICIPALITY_MASTER_ROWS` | 7 | [`MunicipalityMasterRow`](../../data-catalog/06-master.md#municipalitymasterrow) | lib | `lib/master/municipality-master.generated.ts` |
| `PLAN_CONTRACTS` | 11 | [`PlanContract`](../../data-catalog/04-corporate.md#plancontract) | lib | `lib/master/plan-contract.ts` |
| `PRICE_BOOKS` | 6 | [`PriceBook`](../../data-catalog/06-master.md#pricebook) | lib | `lib/service-catalog.ts` |
| `PRICE_OVERRIDES` | 3 | [`PriceOverride`](../../data-catalog/05-billing.md#priceoverride) | lib | `lib/billing-rate.ts` |
| `REWARD_KINDS` | 22 | [`RewardKind`](../../data-catalog/05-billing.md#rewardkind) | lib | `lib/reward-master.ts` |
| `SUBSIDY_RATES` | 3 | [`SubsidyRate`](../../data-catalog/04-corporate.md#subsidyrate) | lib | `lib/subsidy-rate.ts` |
| `WORK_ATTRIBUTES` | 5 | [`WorkAttribute`](../../data-catalog/06-master.md#workattribute) | lib | `lib/work-attribute-master.ts` |

### 코드값 3개

[`BizDivision`](../../code-catalog/05-billing.md#bizdivision) · [`ClosingScenario`](../../code-catalog/05-billing.md#closingscenario) · [`ContactPurpose`](../../code-catalog/07-communication.md#contactpurpose)

### 상수·설정과 라벨

<details><summary>마스터·설정 상수 11개, 라벨·표시용 상수 3개</summary>

**마스터·설정 상수**: `COOSYS_BRANCHES`¹, `COOSYS_CLIENTS`, `COOSYS_NANNIES`¹, `COOSYS_ORDERS`, `CORP_CONTRACTS`¹, `DEFAULT_BILLING_SETTINGS`¹, `NANNY_APP_OWN_ORDERS`¹, `NANNY_BRANCHES`¹, `PRODUCT_ROWS`¹, `STATION_ADDRESS`¹, `STATIONS`¹

**라벨·표시용**: `CLOSING_SETTING_LABEL`¹, `PERIOD_EXCEPTION_LABEL`, `PERIOD_EXCEPTION_TONE`

¹ 화면이 부르는 lib 모듈 안에서 쓰는 것. 정의는 [목업 데이터셋·상수](../../data-catalog/11-datasets.md) 참고.

</details>

### 업무 로직 모듈

<details><summary>27개 모듈</summary>

| 모듈 | 쓰는 함수·상수 | 사용 위치 |
|---|---|---|
| `lib/biz-billing-system.ts` | `pendingInvoiceOrders`, `withOverlays` | biz/ResultReminderPanel, useBillingOrders |
| `lib/biz-closing.ts` | `BizDivision`, `closingTargetMonth`, `formatClosingMonth` | 화면 본체 |
| `lib/biz-invoices.ts` | `InvoiceIssuance`, `buildOrderInvoices` | useBillingOrders, useInvoiceIssuance |
| `lib/biz-period.ts` | `NegativeAmountItem`, `PERIOD_EXCEPTION_LABEL`, `PERIOD_EXCEPTION_TONE`, `PeriodException`, `judgeLock`, `moneyOnly` 외 1 | 화면 본체 |
| `lib/biz-red-black.ts` | `toSalesCorrections` | 화면 본체 |
| `lib/biz-reporting.ts` | `correctionsInMonth`, `invoiceMonthOf`, `salesByCategory`, `salesOrderFacts` | 화면 본체 |
| `lib/calc-masters.ts` | `CalcMasters`, `attributesIn` | useMasterVersions, 화면 본체 |
| `lib/cell-format.ts` | `EMPTY_CELL` | common/DataTable |
| `lib/client-overlay.ts` | `applyClientOverlay` | biz/ResultReminderPanel, useBillingOrders |
| `lib/closing-exceptions.ts` | `buildClosingExceptions` | 화면 본체 |
| `lib/closing-settings-approval.ts` | `applyApprovedClosingSettings` | useInvoiceIssuance, 화면 본체 |
| `lib/corp-roster-snapshot.ts` | `monthRosterSnapshot` | useSaveMonthRosters |
| `lib/coupon-pipeline-sources.ts` | `billingCouponsOf`, `couponPipelineOf` | useCouponPipeline |
| `lib/coupon-pipeline.ts` | `CouponPipelineRow`, `couponPendingCount` | useCouponPipeline, 화면 본체 |
| `lib/customer-contact.ts` | `CONTACT_TEMPLATES`, `ContactPurpose`, `ContactTemplate`, `lastContactOfTarget`, `renderContactTemplate` | biz/ContactComposer, biz/ResultReminderPanel |
| `lib/effective-masters.ts` | `buildCalcMasters`, `resolveMasterVersions` | useMasterVersions |
| `lib/master-versions.ts` | `asOfDate` | useMasterVersions |
| `lib/master/contractor.ts` | `corporateContractsForMembers` | useSaveMonthRosters |
| `lib/mock-clock.ts` | `mockNow` | biz/ResultReminderPanel, useBillingOrders, useCouponPipeline 외 2 |
| `lib/mock-data-biz.ts` | `ClosingScenario`, `buildCorporateContracts`, `buildSalesCorrections` | biz/ResultReminderPanel, 화면 본체 |
| `lib/mock-data-coosys.ts` | `COOSYS_CLIENTS`, `COOSYS_ORDERS`, `getNannyByUid` | biz/ResultReminderPanel, useBillingOrders, 화면 본체 |
| `lib/order-billing.ts` | `findCorpContract` | biz/ResultReminderPanel |
| `lib/order-invoice.ts` | `ConfirmedCouponInput` | useCouponPipeline |
| `lib/order-links.ts` | `orderDetailPath` | common/OrderNoLink |
| `lib/payment-method-sources.ts` | `paymentMembers` | 화면 본체 |
| `lib/payout-summary.ts` | `payoutYenByOrder` | 화면 본체 |
| `lib/result-reminder.ts` | `AUTO_REMINDER_DAYS`, `corporateReminderGroups`, `nannyReminderGroups`, `reminderDetail`, `unreportedOrders` | biz/ResultReminderPanel |

</details>

### 포함 파일

<details><summary>16개</summary>

- `pages/biz/Closing.tsx`
- `components/common/MemberNoLink.tsx`
- `components/common/OrderNoLink.tsx`
- `components/common/DataTable.tsx`
- `components/common/Toast.tsx`
- `components/biz/ResultReminderPanel.tsx`
- `hooks/useUrlSearchState.ts`
- `hooks/useBillingOrders.ts`
- `hooks/useCouponPipeline.ts`
- `hooks/useSaveMonthRosters.ts`
- `hooks/table-density.ts`
- `components/common/data-table-styles.ts`
- `components/biz/ContactComposer.tsx`
- `hooks/url-search-state.ts`
- `hooks/useInvoiceIssuance.ts`
- `hooks/useMasterVersions.ts`

</details>
