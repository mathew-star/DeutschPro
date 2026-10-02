import { describe, expect, it } from "vitest";
import { hashIp } from "@/lib/security/client-ip";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { escapeLike } from "@/db/sql-utils";

describe("serializeJsonLd", () => {
  it("cannot break out of the script tag", () => {
    const out = serializeJsonLd({ headline: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).headline).toBe("</script><script>alert(1)</script>");
  });
});

describe("hashIp", () => {
  it("is salted and never returns the raw IP", () => {
    const a = hashIp("203.0.113.7", "salt-one-salt-one");
    expect(a).not.toContain("203.0.113.7");
    expect(a).toBe(hashIp("203.0.113.7", "salt-one-salt-one"));
    expect(a).not.toBe(hashIp("203.0.113.7", "salt-two-salt-two"));
  });
});

describe("escapeLike", () => {
  it("escapes LIKE wildcards so search is literal", () => {
    expect(escapeLike("50%_off\\")).toBe("50\\%\\_off\\\\");
  });
});
