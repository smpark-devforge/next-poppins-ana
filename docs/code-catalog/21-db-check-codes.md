# 차기 DB CHECK 코드값과 목업 대응

> 생성일 2026-12-11 · 출처 `poppins-code-and-docs/frontend/src` (2026-12-04 판 목업) · [← 코드 카탈로그 목차](README.md)

`db/schema.sql`의 CHECK 제약(`컬럼 = ANY (ARRAY[...])`)에 정의된 코드값 집합과, 값이 겹치는 목업 코드 그룹입니다. 대응은 값 집합의 유사도(Jaccard ≥ 0.5, 숫자만으로 된 코드는 제외)로 고른 **추정**입니다.

- CHECK 코드 컬럼 237개 중 목업 대응 후보가 있는 것 58개

| 테이블.컬럼 | 논리명 | 값 | 목업 대응 후보 |
|---|---|---|---|
| `account_mapping_exceptions.status` | 状態 | held, mapped, resolved, withdrawn | — |
| `account_mappings.bearer_kind` | 負担者種別 [仮置き] | person, corporate, municipality, hotel, facility, voucher_issuer, ltc_federation, care_management_office | — |
| `account_mappings.line_kind` | 明細種別 [仮置き] | service, extension, surcharge, option, transport, expense, cancel, fee, discount, fixed_fee, adjustment, break_deduction | — |
| `account_mappings.tax_category` | 税区分 | taxable, non_taxable, exempt, out_of_scope | — |
| `accounting_export_lines.mapping_method` | 科目付与方法 | auto, manual, inherited | [TagSource](02-nanny.md#tagsource), [MatchingMode](03-order.md#matchingmode), [ClearMode](05-billing.md#clearmode), [AccountingFormRow.mappingMethod](05-billing.md#inline-accountingformrow-mappingmethod) |
| `accounting_export_lines.tax_category` | 税区分 | taxable, non_taxable, exempt, out_of_scope | — |
| `accounting_export_lines.unit_kind` | 単位区分 | annual, monthly_prorated, single | — |
| `accounting_exports.target_system` | 連携先システム名 | vone, tkc | — |
| `adjustments.adjustment_type` | 調整種別 | current_fix, past_adjustment, post_closing_correction, irregular | — |
| `admission_cases.entry_route` | 入会経路区分 | individual, corporate, municipality, gift_card, other | [Contractor.kind](04-corporate.md#inline-contractor-kind) |
| `announcements.audience_kind` | 配信対象区分 | members, workers, both, segment | — |
| `announcements.status` | 状態 | draft, requested, published | [NoticeStatus](07-communication.md#noticestatus), [PublishedContent.status](03-order.md#inline-publishedcontent-status) |
| `approval_requests.status` | 状態 | pending, approved, rejected, returned, withdrawn | [TestimonialStatus](03-order.md#testimonialstatus), [ApprovalStatus](09-system.md#approvalstatus), [ApprovalDecision](09-system.md#approvaldecision) |
| `approval_steps.decision` | 判断区分 | approved, rejected, returned | [ApprovalStatus](09-system.md#approvalstatus), [ApprovalDecision](09-system.md#approvaldecision) |
| `assignment_status_history.from_status` | 変更前状態 | offered, accepted, declined, auto_released, released, confirmed, closed | [ApproachStatus](03-order.md#approachstatus) |
| `assignment_status_history.to_status` | 変更後状態 | offered, accepted, declined, auto_released, released, confirmed, closed | [ApproachStatus](03-order.md#approachstatus) |
| `assignments.offer_channel` | 打診方法 [仮置き] | auto, named, manual, ai, board | [ApproachOrigin](03-order.md#approachorigin) |
| `assignments.release_reason` | 解除理由 | customer, worker, company | — |
| `assignments.status` | 状態 [仮置き] | offered, accepted, declined, auto_released, released, confirmed, closed | [ApproachStatus](03-order.md#approachstatus) |
| `auth_accounts.provider` | 認証方法 | email, google, line, saml | — |
| `billing_items.line_kind` | 対応明細種別 | service, extension, surcharge, option, transport, expense, cancel, fee, discount, fixed_fee, adjustment, break_deduction | — |
| `billing_profiles.payment_method` | 支払方法 | direct_debit, credit, transfer, cash | — |
| `billing_profiles.send_method` | 送付方法 | web, post, fax | — |
| `cancellation_fee_rules.blame` | 帰責区分 | customer, worker, company | — |
| `cancellation_fee_rules.method` | キャンセル料算定方法 | rate, fixed | [CostSharingRule.method](01-member.md#inline-costsharingrule-method) |
| `cancellation_fee_rules.rounding` | 端数処理方法 | up, down, half_up | [KpiData.changeDirection](02-nanny.md#inline-kpidata-changedirection), [NannyRetentionRisk.thanksTrend](02-nanny.md#inline-nannyretentionrisk-thankstrend) |
| `change_request_status_history.from_status` | 変更前状態 | received, in_progress, on_hold, done, rejected, withdrawn | [MemberRequestStatus](01-member.md#memberrequeststatus) |
| `change_request_status_history.to_status` | 変更後状態 | received, in_progress, on_hold, done, rejected, withdrawn | [MemberRequestStatus](01-member.md#memberrequeststatus) |
| `closing_rules.check_severity` | 締め前検査重さ区分 [仮置き] | block, warn | — |
| `closing_rules.rule_kind` | 締めルール種別 | close_day, calc_schedule, monthly_schedule, close_stage, close_run, pre_close_check | — |
| `closing_runs.status` | 状態 [仮置き] | open, running, provisional, closed | — |
| `closing_steps.status` | 状態 | pending, running, done, failed | — |
| `closing_steps.step_kind` | 締め工程種別 [仮置き] | stage, check | — |
| `collection_actions.action_type` | 操作種別 | reminder, suspend_decision, release | — |
| `collection_actions.channel` | 督促手段 | email, post, phone, system | — |
| `collection_rules.payment_method` | 支払方法 | direct_debit, credit, transfer, cash | — |
| `contract_order_constraints.constraint_kind` | 受付条件種別 | no_same_day_order, lead_time_hours | — |
| `contract_roles.role_type` | 役割種別 | contractor, arranger, cost_bearer, beneficiary | — |
| `contracts.status` | 状態 | draft, active, suspended, terminated | — |
| `conversation_participants.participant_kind` | 参加者種別 | person, hq_desk, ai_agent | — |
| `conversation_participants.party_role` | 立場区分 | family, worker, coordinator, back_office, other | — |
| `conversations.context_kind` | 会話種別 | order, assignment, feedback_case, ai_concierge | — |
| `cost_sharing_rule_scopes.line_kind` | 適用明細種別 | service, extension, surcharge, option, transport, expense, cancel, fee, discount, fixed_fee, adjustment, break_deduction | — |
| `cost_sharing_rules.cap_unit` | 上限単位区分 | per_hour, per_visit, per_invoice, per_month | — |
| `cost_sharing_rules.method` | 按分方法 [仮置き] | rate, fixed, cap_full, remainder, unit_price_diff | [CostBearerRule.method](06-master.md#inline-costbearerrule-method) |
| `coupon_checks.check_stage` | 確認段階区分 | reconcile, double_check | — |
| `coupon_instances.status` | 状態 | issued, declared, held, verified, redeemed, void | — |
| `coupon_receipts.medium` | 媒体区分 | paper, electronic | [CouponMedium](05-billing.md#couponmedium), [CouponMediumKind](05-billing.md#couponmediumkind) |
| `coupon_receipts.receipt_origin` | 受領予定区分 [仮置き] | planned, adhoc | [CouponPipelineRow.origin](05-billing.md#inline-couponpipelinerow-origin) |
| `coupon_receipts.receipt_status` | 受領申告状態 [仮置き] | received, missing, check | [CouponReceipt.state](03-order.md#inline-couponreceipt-state) |
| `coupon_types.medium` | 媒体区分 | paper, electronic, both | [CouponMedium](05-billing.md#couponmedium), [CouponMediumKind](05-billing.md#couponmediumkind) |
| `coupon_types.nature` | 性質区分 | discount, condition_of_use | — |
| `disaster_declarations.audience_kind` | 配信対象区分 | members, workers, both, segment | — |
| `discount_rules.evaluated_at_basis` | 判定基準日区分 | order_date, invoice_date | — |
| `discount_rules.method` | 割引方法 | rate, fixed | [CostSharingRule.method](01-member.md#inline-costsharingrule-method) |
| `document_access_events.access_kind` | 帳票操作種別 [仮置き] | download, view | — |
| `document_access_events.channel` | 操作画面区分 [仮置き] | member_mypage, corp_mypage, worker_mypage, admin | — |
| `document_access_events.document_kind` | 帳票種別 [仮置き] | invoice_document, receipt, worker_payment_document | — |
| `document_versions.status` | 状態 | draft, published | [NoticeStatus](07-communication.md#noticestatus), [PublishedContent.status](03-order.md#inline-publishedcontent-status) |
| `documents.audience_kind` | 配信対象区分 | members, workers, both, segment | — |
| `eligibility_reviews.decision` | 判定区分 | eligible, needs_check, ineligible | — |
| `eligibility_rules.as_of_basis` | 年齢基準区分 | usage_date, birth_month_end, fiscal_year_end | — |
| `eligibility_rules.effect` | 効果区分 | corporate_coverage, usage_eligibility | — |
| `eligibility_rules.rule_type` | 条件種別 [仮置き] | max_age, min_age, sibling, other, document | — |
| `engagement_types.tobe_engagement_type` | 次期雇用区分 | subcontract, contract_employee, part_time | — |
| `entitlement_ledger_entries.movement` | 動き種別 | hold, consume, release, adjust | — |
| `entitlements.limit_period` | 上限区切り区分 [仮置き] | day, month, year | [ProductEntitlement.period](06-master.md#inline-productentitlement-period) |
| `entitlements.scope` | 枠対象区分 | org_total, per_employee, per_beneficiary | — |
| `entitlements.unit` | 枠単位区分 | hours, count, amount | [Entitlement.unit](01-member.md#inline-entitlement-unit), [ProductEntitlement.unit](06-master.md#inline-productentitlement-unit) |
| `external_identity_proofs.proof_type` | 確認方法 | jpki, document, agency_result | — |
| `family_profile_answers.answer_source` | 回答元区分 | member, operator, ai_extracted | — |
| `fee_definitions.billing_cycle` | 請求周期区分 | once, yearly, monthly | [FeeCycle](05-billing.md#feecycle) |
| `fee_definitions.fee_type` | 課金項目種別 | admission, annual, monthly, course, trial, visitor, corporate_contract, postage | — |
| `fee_definitions.recognition_method` | 売上計上方法 | on_billing, monthly_straight_line | — |
| `fee_prices.tax_inclusion` | 税込区分 | inclusive, exclusive | [BasePriceRow.taxInclusion](06-master.md#inline-basepricerow-taxinclusion) |
| `fee_prices.verification_status` | 検証状態 | unverified, verified | — |
| `fee_rules.fee_kind` | 手数料会費種別 | same_day, day_before, emergency, infection, headcount_tier | — |
| `fee_rules.method` | 手数料算定方法 | rate, fixed | [CostSharingRule.method](01-member.md#inline-costsharingrule-method) |
| `feedback_cases.from_party` | 申出元区分 | family, worker, other | — |
| `feedback_cases.status` | 状態 | open, in_progress, waiting, resolved, legacy_unknown | [IrregularStatus](03-order.md#irregularstatus) |
| `feedback_cases.to_party` | 申出先区分 | family, worker, coordinator, back_office, other | — |
| `feedback_cases.waiting_for` | 待ち先区分 | family, worker, internal | — |
| `feedback_entries.collection_method` | 収集方法 | intake_v2, legacy_popres, legacy_clminf | — |
| `feedback_entries.status` | 状態 | received, in_review, reviewed, withdrawn | — |
| `feedback_publications.audience` | 公開先区分 | worker, families | — |
| `feedback_publications.status` | 状態 | draft, approved, published, held, withdrawn | — |
| `handover_notes.author_kind` | 書き手区分 | worker, coordinator | — |
| `household_pets.animal_kind` | ペット種別 | dog, cat, bird, reptile, other | — |
| `household_pets.housing` | 屋内外区分 | indoor, outdoor | — |
| `integration_job_rows.result` | 処理結果区分 | created, updated, duplicate, failed, skipped | — |
| `integration_jobs.kind` | 取込種別 | vone_reconciliation, paygent_result, mizuho_factor_result, moneytree_statement, moneyforward_statement, municipal_payment, electronic_voucher, kintone_approval | — |
| `internal_bank_accounts.account_kind` | 口座用途区分 | admission, general, off_system | — |
| `internal_units.unit_type` | 内部組織種別 | company, branch, department, facility | — |
| `invoice_documents.document_stage` | 帳票段階区分 [仮置き] | preliminary, final | [ReportKind](08-dashboard.md#reportkind), [ReportCancellationRecord.kind](05-billing.md#inline-reportcancellationrecord-kind) |
| `invoice_documents.format` | 帳票形式区分 [仮置き] | pdf, excel | — |
| `invoice_line_versions.phase` | 予実区分 [仮置き] | estimated, actual, closed | — |
| `invoice_lines.correction_class` | 訂正区分 [仮置き] | error_correction, consideration_return | [CorrectionClass](05-billing.md#correctionclass) |
| `invoice_lines.line_kind` | 明細種別 | service, extension, surcharge, option, transport, expense, cancel, fee, discount, fixed_fee, adjustment, break_deduction | — |
| `invoice_lines.line_role` | 行役割区分 [仮置き] | normal, reversal, rebook | [LineRole](05-billing.md#linerole) |
| `invoice_lines.rebooked_role` | 訂正元行役割区分 [仮置き] | normal, rebook | [LineRole](05-billing.md#linerole) |
| `invoice_lines.reversed_role` | 打消し対象行役割区分 [仮置き] | normal, rebook | [LineRole](05-billing.md#linerole) |
| `invoice_lines.tax_category` | 税区分 | taxable, non_taxable, exempt, out_of_scope | — |
| `invoice_submissions.result` | 結果 | submitted, accepted, rejected | — |
| `invoice_submissions.submission_method` | 提出方法 | post, electronic, portal, hand | — |
| `invoices.document_kind` | 書類種類区分 [仮置き] | invoice, credit_note, debit_note | [CorrectionDocumentKind](05-billing.md#correctiondocumentkind) |
| `invoices.status` | 状態 [仮置き] | draft, approved, issued, partially_paid, paid, cancelled | — |
| `irregular_cases.status` | 状態 | open, in_progress, resolved | [IrregularStatus](03-order.md#irregularstatus), [InquiryStatus](07-communication.md#inquirystatus), [DataCheckStatus](09-system.md#datacheckstatus) |
| `letter_extractions.category` | タグ分類区分 | skill, experience, quality | [TagCategory](02-nanny.md#tagcategory) |
| `letter_extractions.decision` | 採否区分 | accepted, rejected | — |
| `letters.ocr_status` | OCR状態 [仮置き] | pending, processing, processed, failed | [Letter.ocrStatus](02-nanny.md#inline-letter-ocrstatus) |
| `letters.ocr_status` | OCR状態 [仮置き] | processed, failed | [Letter.ocrStatus](02-nanny.md#inline-letter-ocrstatus) |
| `letters.purge_reason` | 消去理由 | self_delete, retention, request | — |
| `media_disclosures.audience_kind` | 開示先区分 | person, role, order_assignees | — |
| `media_disclosures.audience_role_type` | 開示先立場種別 | customer, employee, part_time, contractor, admin | — |
| `media_objects.disclosure_scope` | 公開範囲区分 [仮置き] | restricted, open | — |
| `media_objects.media_kind` | 媒体種別 | image, document, audio, video | — |
| `media_objects.resource_kind` | 資料種別 [仮置き] | map, medication, other | [ResourceKind](01-member.md#resourcekind), [RESOURCE_KINDS](01-member.md#resource-kinds) |
| `member_change_requests.channel` | 受付経路区分 [仮置き] | phone, email, mypage, spreadsheet, app, nanny_relay | — |
| `member_change_requests.request_type` | 依頼種別 [仮置き] | address_change, add_child, correct_child, remove_child, suspend, withdraw, payment_method_change, add_plan, other | — |
| `member_change_requests.requester_kind` | 依頼者種別 [仮置き] | family, worker, other | — |
| `member_change_requests.status` | 状態 [仮置き] | received, in_progress, on_hold, done, rejected, withdrawn | [MemberRequestStatus](01-member.md#memberrequeststatus) |
| `member_search_preference_skills.requirement_kind` | 条件種別 | preferred, required | [Preference](07-communication.md#preference) |
| `member_worker_compatibility.compatibility_grade` | 相性段階区分 | good, normal, few, bad | [Compatibility](03-order.md#compatibility) |
| `member_worker_compatibility.grade_source` | 相性登録方法 | impressions, manual, legacy | — |
| `member_worker_restrictions.requested_by_party` | 申出者区分 | family, worker, other | — |
| `membership_service_statuses.reason` | 状態理由 | voluntary, payment_failure, forced | — |
| `messages.message_kind` | 発言種別 [仮置き] | confirmation_request, confirmation_answer | — |
| `municipality_program_terms.payment_cycle` | 払込周期区分 | monthly, semiannual, three_times_a_year, quarterly, lump_after_grant, other | — |
| `notification_preferences.channel` | 通知方法 | email, app, sms, post | — |
| `notifications.status` | 状態 | queued, sent, failed, resent | — |
| `options.tax_category` | 税区分 | taxable, non_taxable, exempt | — |
| `options.unit_kind` | 単位区分 | count, hour | [OptionUnitKind](06-master.md#optionunitkind) |
| `order_beneficiary_snapshots.source_kind` | 参照元種別 | profile, health_record | — |
| `order_care_items.care_code` | お世話内容コード | indoor_play, outdoor_play, transfer, study, milk, baby_food, meal, nap, diaper, toilet_small, toilet_large, toilet_training | — |
| `order_disclosure_settings.effect` | 開示可否区分 | deny, allow | — |
| `order_nominations.nomination_source` | 指名元区分 | member_app, reception, regular | — |
| `order_notes.audience_stage` | 宛先段階区分 | family, offer, accepted, internal | — |
| `order_notes.written_by_party` | 書き手区分 | family, worker, other | — |
| `order_skill_requirements.requirement_kind` | 要件種別 | preferred, required | [Preference](07-communication.md#preference) |
| `order_skill_requirements.source` | 指定元区分 | member_app, reception, regular | — |
| `order_transfers.destination_kind` | 送迎先種別 | nursery, kindergarten, elementary_school, after_school, other | — |
| `order_transfers.transport_means` | 移動手段 | stroller, baby_carrier, walk, train, bus, taxi, other | — |
| `order_types.billing_unit` | 課金単位区分 | hour, visit, day, month | — |
| `order_types.tax_category` | 税区分 | taxable, non_taxable, exempt | — |
| `orders.board_setting` | 掲示板掲示区分 [仮置き] | normal, not_allowed, forced | [CancelNotify](03-order.md#cancelnotify), [ChangeNotify](03-order.md#changenotify) |
| `orders.cancel_blame` | 取消都合区分 [仮置き] | customer, worker, company | — |
| `orders.care_location_kind` | お世話場所種別 [仮置き] | home, parents_home, other | [SavedPlace.kind](01-member.md#inline-savedplace-kind) |
| `orders.nanny_preference_mode` | ナニー希望方式 [仮置き] | ranked, fill_priority | [ServiceRequest.nannyPreferenceMode](01-member.md#inline-servicerequest-nannypreferencemode) |
| `orders.received_channel` | 受付方法 [仮置き] | web, phone, email, mypage, app | — |
| `organization_contacts.contact_type` | 連絡手段種別 | phone, email, fax, address, portal | — |
| `organization_contacts.usage` | 用途区分 | billing, report, general | — |
| `organization_membership_checks.method` | 確認方法 | self_report, roster_check | — |
| `organization_membership_checks.result` | 在籍状態 | active, retired, unknown | — |
| `organizations.org_type` | 外部主体種別 [仮案] | corporate, municipality, hotel, facility, voucher_issuer, ltc_federation, care_management_office | — |
| `party_relationships.rel_type` | 関係種別 | parent_of, guardian_of, spouse_of, grandparent_of, sibling_of, caretaker_of, emergency_contact_of, pickup_authorized_for | — |
| `party_relationships.source` | 登録方法 [仮置き] | user_qr, operator, migration, inferred, member_app | — |
| `party_relationships.verification_status` | 検証状態 | verified, unverified, pending | — |
| `payment_applications.method` | 充当方法 | auto, manual | [TagSource](02-nanny.md#tagsource), [ApproachOrigin](03-order.md#approachorigin), [MatchingMode](03-order.md#matchingmode), [ClearMode](05-billing.md#clearmode) |
| `payment_attempts.request_method` | 依頼方式 | direct_debit, credit, on_demand_link | — |
| `payment_attempts.result` | 結果 | pending, succeeded, failed, cancelled | — |
| `payment_classifications.classification` | 入金分類 | normal, advance, deposit | — |
| `payment_method_change_requests.reason` | 申請理由 | customer_request, debit_failed, company_guidance | — |
| `payment_method_change_requests.requested_method` | 希望支払方法 | transfer, direct_debit, credit | [PaymentErrorChannel](05-billing.md#paymenterrorchannel), [PaymentChannel](05-billing.md#paymentchannel) |
| `payment_method_registrations.method` | 支払方法 | direct_debit, credit | — |
| `payment_method_registrations.status` | 状態 | applied, active, expired, suspended, error | — |
| `payments.investigation_status` | 調査状態 | none, investigating, suspense | — |
| `payments.payment_method` | 決済手段 | transfer, direct_debit, credit, cash | — |
| `person_consents.consent_type` | 同意種別 [仮置き] | marketing_cross_business, data_link, relationship_share, worker_rating_display, member_privacy_policy, worker_privacy_policy, member_ai_assist, worker_ai_assist, child_photo_share_worker, care_photo_capture | — |
| `person_contacts.address_kind` | 住所種別 | residential, registered_residence | — |
| `person_contacts.contact_type` | 連絡手段種別 | phone, email, address, line, fax | — |
| `person_contacts.usage` | 用途区分 | normal, emergency, disaster | — |
| `person_media.purpose` | 関係種別 [仮置き] | subject, child_photo, profile_photo, document, member_resource | — |
| `person_organization_memberships.source` | 在籍根拠区分 | self_report, roster_check, contract | — |
| `person_places.place_kind` | お世話場所種別 | parents_home, other | — |
| `person_roles.role_type` | 立場種別 | customer, employee, part_time, contractor, admin | — |
| `person_worker_skills.source` | 登録方法 [仮置き] | manual, ai_letter, training | — |
| `person_worker_skills.status` | 状態 [仮置き] | scheduled, in_progress, absent, completed | — |
| `persons.party_type` | 主体種別 | person, pet | — |
| `persons.status` | 状態 | active, merged, suspended, deceased | — |
| `price_books.book_type` | 料金表種別 | standard, corporate, subsidy | — |
| `price_revision_items.target_kind` | 対象種別 | price, fee_price, worker_pay_rate | — |
| `prices.rounding` | 端数処理方法 | up, down, half_up | [KpiData.changeDirection](02-nanny.md#inline-kpidata-changedirection), [NannyRetentionRisk.thanksTrend](02-nanny.md#inline-nannyretentionrisk-thankstrend) |
| `prices.tax_inclusion` | 税込区分 | inclusive, exclusive | [BasePriceRow.taxInclusion](06-master.md#inline-basepricerow-taxinclusion) |
| `prices.verification_status` | 検証状態 | unverified, verified | — |
| `protection_orders.reason_code` | 遮断理由 | dv, shien_sochi, ichiji_hogo, other | — |
| `receipts.delivery_method` | 交付方法 | mypage, post, email, custom | [DeliveryChannel](07-communication.md#deliverychannel) |
| `receipts.status` | 状態 | issued, reissued, cancelled | — |
| `refunds.status` | 状態 | requested, scheduled, executed, cancelled | — |
| `revenue_recognition_entries.recognition_basis` | 計上基準区分 | service_delivery, cash, correction, reversal | — |
| `reward_kinds.line_kind` | 費目区分 | base, allowance, transport, reimbursement, incentive, deduction | — |
| `safety_reports.reported_channel` | 報告経路区分 | web, phone, email, mypage, app | — |
| `sales_report_lines.source_kind` | 売上系統区分 | system, off_system, correction | — |
| `sales_reports.report_kind` | 報告種別 | flash, final, corporate | — |
| `source_links.method` | 突合方法 | exact, fuzzy, manual | — |
| `source_links.source_system` | 旧システム区分 | childcare, silver, nursery, popisi, legacy_auth, kintone, smarthr, obic | — |
| `stored_value_accounts.kind` | 価値種別 | gift, point, ticket | — |
| `stored_value_accounts.unit` | 価値単位区分 | yen, point, count | — |
| `stored_value_transactions.direction` | 増減区分 | credit, debit | — |
| `stored_value_transactions.source` | 発生元区分 | purchase_payment, grant, invoice_line, expiry, refund | — |
| `subsidy_accrual_rates.unit` | 算定単位区分 | person_month, hour, visit | — |
| `subsidy_accruals.estimate_kind` | 見込区分 | estimate, confirmed | — |
| `subsidy_applications.review_status` | 審査状態 | draft, applied, under_review, granted, rejected | — |
| `subsidy_programs.billing_route` | 請求経路区分 | invoice, cashback | — |
| `subsidy_rules.cap_unit` | 上限単位区分 | per_hour, per_visit, per_invoice, per_month | — |
| `subsidy_rules.method` | 上限方式区分 | rate, fixed, cap_full, remainder | [CostBearerRule.method](06-master.md#inline-costbearerrule-method) |
| `surcharges.method` | 割増算定方法 | rate, fixed | — |
| `surcharges.time_band` | 時間帯区分 | night, midnight, early, holiday, peak | — |
| `tax_inclusion_defaults.tax_inclusion` | 税込区分 | inclusive, exclusive | [BasePriceRow.taxInclusion](06-master.md#inline-basepricerow-taxinclusion) |
| `tax_rates.rate_type` | 税率種別 | standard, reduced | — |
| `tax_rates.tax_category` | 税区分 | taxable, non_taxable, exempt, out_of_scope | — |
| `thanks_messages.sender_kind` | 送り手種別 [仮置き] | operator, employee, colleague | [ThanksSenderType](07-communication.md#thankssendertype) |
| `work_attributes.attribute_kind` | 実績属性種別 | detail, option, surcharge | [WorkAttributeKind](06-master.md#workattributekind), [WORK_ATTRIBUTE_KINDS](06-master.md#work-attribute-kinds) |
| `work_attributes.tax_category` | 税区分 | taxable, non_taxable, exempt, out_of_scope | — |
| `work_expenses.tax_inclusion` | 税込区分 | inclusive, exclusive | — |
| `work_record_hq_reports.report_mode` | 報告区分 | normal, changed | [OperationReport.mode](03-order.md#inline-operationreport-mode) |
| `work_record_self_assessments.grade` | 自己評価区分 | A, B, C | — |
| `work_records.customer_impression` | お客様印象区分 [仮置き] [要配慮] | not_again, neutral, want_again | — |
| `work_records.delay_reason` | 遅延理由 [仮置き] | customer, worker, train_delay | — |
| `work_records.pay_category` | 報酬区分 | paid, training_accompaniment, senior_accompaniment, unpaid | — |
| `work_records.status` | 状態 | draft, submitted, confirmed | [NannyResultEntry.status](02-nanny.md#inline-nannyresultentry-status) |
| `work_report_pages.page_kind` | ページ種別 | report_page, photo | — |
| `work_reports.report_type` | 日報様式種別 | childcare, nursing_care | — |
| `worker_engagements.engagement_type` | 雇用区分 | subcontract, contract_employee, part_time | — |
| `worker_event_registrations.evaluation` | 評価区分 | 1, 2, 3, 4, 5 | — |
| `worker_event_registrations.status` | 状態 [仮置き] | scheduled, in_progress, absent, completed | — |
| `worker_events.format` | 開催形式区分 | online, offline, hybrid | [EventFormat](07-communication.md#eventformat) |
| `worker_events.status` | 状態 [仮置き] | accepting, in_progress, completed | — |
| `worker_interview_requests.status` | 面談希望状態 [仮置き] | requested, confirmed | — |
| `worker_payment_documents.document_kind` | 支払帳票種別 [仮置き] | payment_statement, payment_certificate | — |
| `worker_payment_documents.format` | 帳票形式区分 | pdf, excel | — |
| `worker_payment_files.file_kind` | ファイル種別 | text, fb | — |
| `worker_payment_lines.entry_origin` | 入力起源区分 | calculated, manual | — |
| `worker_payment_lines.line_kind` | 費目区分 | base, allowance, transport, reimbursement, incentive, deduction | — |
| `worker_payment_route_rules.engagement_type` | 雇用区分 | subcontract, contract_employee, part_time | — |
| `worker_payment_route_rules.line_kind` | 費目区分 | base, allowance, transport, reimbursement, incentive, deduction | — |
| `worker_profile_versions.version_kind` | 版種別 | draft, published | [NoticeStatus](07-communication.md#noticestatus), [PublishedContent.status](03-order.md#inline-publishedcontent-status) |
| `worker_service_areas.area_kind` | 地域種別 | station, municipality | — |
