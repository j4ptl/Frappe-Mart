# Copyright (c) 2025, dsfss and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class person(Document):
    @property
    def age(self):
        return frappe.utils.now_datetime() - self.creation # type: ignore

